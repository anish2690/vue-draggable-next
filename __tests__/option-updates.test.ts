import { mount } from '@vue/test-utils'
import { VueDraggableNext } from '../src'

// setup.ts mocks sortablejs globally; these tests need the real option store.
jest.mock('sortablejs', () => jest.requireActual('sortablejs'))

const mountWith = (attrs: Record<string, any>) =>
  mount(VueDraggableNext as any, { props: { modelValue: [] }, attrs })

const option = (wrapper: any, name: string) =>
  wrapper.vm.sortableInstance.option(name)

describe('Sortable option updates after mount', () => {
  it('forwards changed options', async () => {
    const wrapper = mountWith({ disabled: true, 'ghost-class': 'a' })
    expect(option(wrapper, 'disabled')).toBe(true)

    await wrapper.setProps({ disabled: false, 'ghost-class': 'b' } as any)

    expect(option(wrapper, 'disabled')).toBe(false)
    expect(option(wrapper, 'ghostClass')).toBe('b')
  })

  it('forwards an option added when none was set at mount', async () => {
    const wrapper = mountWith({})
    expect(option(wrapper, 'disabled')).toBe(false)

    await wrapper.setProps({ disabled: true } as any)

    expect(option(wrapper, 'disabled')).toBe(true)
  })

  it('does not replace the internal event handlers', async () => {
    const wrapper = mountWith({ disabled: true, onStart: () => {} })
    const onStart = option(wrapper, 'onStart')

    await wrapper.setProps({ disabled: false, onStart: () => {} } as any)

    expect(option(wrapper, 'disabled')).toBe(false)
    expect(option(wrapper, 'onStart')).toBe(onStart)
  })
})
