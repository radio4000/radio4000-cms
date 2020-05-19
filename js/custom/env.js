const devServerUrl = 'http://localhost:5000'
const prodServerUrl = 'https://internet4000.gitlab.io'

const isDevelopment = () => {
	return window.location.origin.startsWith(devServerUrl)
}

const isProduction = () => {
	return !isDevelopment()
}

let siteUrl
if (isDevelopment()) {
	siteUrl = devServerUrl
} else {
	siteUrl = prodServerUrl
}

let sitePathname
if (isDevelopment()) {
	sitePathname = ''
} else {
	sitePathname = '/radio4000-cms'
}

export {
	siteUrl,
	sitePathname,
	isDevelopment,
	isProduction
}
