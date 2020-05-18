import page from "//unpkg.com/page/page.mjs"

page.configure({window:window})

page('/account', () => {
	console.log('account')
})

page('/', () => {
	console.log('home')
})

const Router = {}

export {
	page
}
