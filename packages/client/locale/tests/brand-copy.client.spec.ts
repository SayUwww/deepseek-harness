// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Context } from '@deepseek-ai/cordis'
import { brandCopy } from '../src/brand-copy.ts'
import { LocaleRuntime } from '../src/client/index.ts'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('SayUx client copy', () => {
  it('leaves upstream builds unchanged', () => {
    expect(brandCopy('DeepSeek Harness 更新与探索未至之境', 'DeepSeek Harness')).toBe('DeepSeek Harness 更新与探索未至之境')
    expect(brandCopy('DeepSeek Harness 更新与探索未至之境', undefined)).toBe('DeepSeek Harness 更新与探索未至之境')
  })

  it('projects the product name and Chinese headline for a SayUx build', () => {
    expect(brandCopy('DeepSeek Harness 更新', 'SayUx')).toBe('SayUx 更新')
    expect(brandCopy('探索未至之境', 'SayUx')).toBe('倾听感受思考')
    expect(brandCopy('重启 DSH 后生效；DSH_HOME 和 dsh-doc 保持兼容', 'SayUx'))
      .toBe('重启 SayUx 后生效；DSH_HOME 和 dsh-doc 保持兼容')
  })

  it('rebrands dictionary copy without rewriting values supplied by a caller', () => {
    vi.stubEnv('DSH_CLIENT_TITLE', 'SayUx')
    vi.stubGlobal('navigator', { languages: ['zh-CN'], language: 'zh-CN' })
    const locale = new LocaleRuntime(new Context())
    locale.register('ns', 'zh', {
      notice: '欢迎使用 DeepSeek Harness，{name}',
      headline: '探索未至之境',
    })
    const t = locale.bind('ns')
    expect(t('notice', { name: 'DeepSeek Harness 用户' })).toBe('欢迎使用 SayUx，DeepSeek Harness 用户')
    expect(t('headline')).toBe('倾听感受思考')
  })
})
