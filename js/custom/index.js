import '//cdn.jsdelivr.net/npm/radio4000-player'
import R4Cms from './radio4000-cms.js'
import Radio4000ApplicationRouter from './radio4000-application-router.js'
import './firebase.js'
import './nav.js'

customElements.define('radio4000-cms', R4Cms)
customElements.define('radio4000-application-router', Radio4000ApplicationRouter)

export default {}
