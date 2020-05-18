const devServerUrl = 'http://localhost:5000'
const prodServerUrl = 'https://internet4000.gitlab.io/radio4000-cms/account'

const isDevelopment = () => {
	return window.location.origin.startsWith(devServerUrl)
}

const isProduction = () => {
	return !isDevelopment()
}

let siteUrl
if (isDevelopment) {
	siteUrl = devServerUrl
} else {
	siteUrl = prodServerUrl
}

export {
	siteUrl,
	isDevelopment,
	isProduction
}
