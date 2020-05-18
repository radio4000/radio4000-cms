import { siteUrl } from './env.js'

const navMainConfig = {
	'base-url': siteUrl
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
