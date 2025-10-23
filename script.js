import { $ } from './dom.js'

class GoogleTranslator{
    static SUPPORTED_LANGUAGES = [
        'en',
        'es',
        'fr',
        'de',
        'it',
        'pt',
        'ru',
        'ja',
        'zh',
    ]

    static FULL_LANGUAGES_CODES = {
        es: 'es-HN',
        en: 'en-US',
        fr: 'fr-FR',
        de: 'de-DE',
        it: 'it-IT',
        pt: 'pt-PT',
        ru: 'ru-RU',
        ja: 'ja-JP',
        zh: 'zh-CN',
    }

    static DEFAULT_SOURCE_LANGUAGE = 'es'
    static DEFAULT_TARGET_LANGUAGE = 'en'

    constructor() {
        this.init()
        this.setupEventListeners()

        this.currentTranlator = null
        this.currentDetector = null
    }

    init() {
        // Recuperamos todo los elementos del DOM que necesitamos
        this.inputText = $('#inputText')
        this.outputText = $('#outputText')
        this.sourceLanguage = $('#sourceLanguage')
        this.targetLanguage = $('#targetLanguage')
        this.swapLanguages = $('#iswapLanguages')
        this.inputText = $('#inputText')
        this.inputText = $('#inputText')
        this.inputText = $('#inputText')
    }
}
