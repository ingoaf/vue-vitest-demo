import { describe, it, expect, test, vi } from 'vitest'

import { mount } from '@vue/test-utils'
import App from './App.vue'

describe('App', () => {
  it('received hide emit', () => {
    const wrapper = mount(App)

    wrapper.get('button').trigger('click')
  })
})
