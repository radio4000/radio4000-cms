import {page} from '../router/index.js'
import {sitePathname} from './env.js'


const buildHref = (itemHref) => {
	let href
	if (sitePathname) {
		href = `${sitePathname}${itemHref}`
	} else {
		href = itemHref
	}
	return href
}

// https://github.com/visionmedia/page.js/issues/537
page.configure({window: window})

/* if we have a path-name, use it as path base */
if (sitePathname) {
	page.base(sitePathname)
}

export {
	page,
	buildHref
}
