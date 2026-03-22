import { describe, it, expect, test, vi, afterEach } from 'vitest'

import { flushPromises, mount } from '@vue/test-utils'
import HelloWorld from './HelloWorld.vue'
import { getNationalityForName, getCountryAndFlag, type CountryAndFlag } from './HelloWorld'

// we mock the whole module
vi.mock('./HelloWorld.ts', () => ({
  getNationalityForName: vi.fn().mockResolvedValue('DE'),
  getCountryAndFlag: vi.fn().mockResolvedValue({
    country: 'Germany',
    flag: '🇩🇪',
  } as CountryAndFlag),
}))

describe('HelloWorld', () => {
  it('renders properly', () => {
    const wrapper = mount(HelloWorld, { props: { msg: 'Hello Vitest', name: 'Ingo' } })
    expect(wrapper.text()).toContain('Hello Vitest')
  })

  test('hide button functionality', async () => {
    // when - the component is mounted
    const wrapper = mount(HelloWorld, {
      shallow: true,
      props: { msg: 'Hello world', name: 'Ingo' },
    })

    // then - the button is visible
    expect(wrapper.get('button').text()).toContain('Click me')

    // when - the button is clicked
    await wrapper.get('button').trigger('click')

    // then - a hide event is emitted
    expect(wrapper.emitted()).toHaveProperty('hide')
    const hideEvents = wrapper.emitted('hide')
    if (hideEvents?.length && hideEvents[0]?.length) {
      expect(hideEvents[0][0]).toBe(false)
    }

    // then - the hidden message is shown
    expect(wrapper.find('.hidden-message').exists()).toBe(true)
    expect(wrapper.get('.hidden-message').text()).toBe('Hidden message')

    // when - the button is clicked again
    await wrapper.get('button').trigger('click')
    // then - the message is hidden again
    expect(wrapper.find('.hidden-message').exists()).toBe(false)
  })

  it('renders greeting correctly', async () => {
    const wrapper = mount(HelloWorld)

    await wrapper.setProps({
      msg: 'Test Hello',
      name: 'Ingo',
    })

    expect(wrapper.text()).toContain('Test Hello')
  })

  it('renders nationality correctly', async () => {
    const wrapper = mount(HelloWorld)
    await wrapper.setProps({
      msg: 'Test Hello',
      name: 'Fritz',
    })

    expect(getNationalityForName).toHaveBeenCalledTimes(1)
    expect(getCountryAndFlag).toHaveBeenCalledTimes(1)

    await flushPromises()

    expect(wrapper.get('#nationality').text()).toContain('Germany 🇩🇪')

    await wrapper.setProps({
      name: 'TestName',
    })
  })

  // we mock in the last test, but mocking automatically applies for all tests
  // therefore we need to clear the mock calls after every test if we want
  // to check the count
  afterEach(() => {
    vi.clearAllMocks() // resets call counts after each test
  })
})
