const devServerUrl = 'http://localhost:5000'
const prodServerUrl = 'https://internet4000.gitlab.io/radio4000-cms/account'

const navMainConfig = {
	'base-url': ''
}

if (window.location.origin === devServerUrl) {
	navMainConfig['base-url'] = devServerUrl
} else {
	navMainConfig['base-url'] = prodServerUrl
}

if (navMainConfig) {
  const $navMain = document.querySelector('nav-main')
  if ($navMain) {
		Object.keys(navMainConfig).forEach(key => {
	    $navMain.setAttribute(key, navMainConfig[key])
		})
  }
}

export default {}
