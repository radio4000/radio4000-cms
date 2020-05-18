import page from "//unpkg.com/page/page.mjs"

// https://github.com/visionmedia/page.js/issues/537
page.configure({window: window})

export {
	page
}
