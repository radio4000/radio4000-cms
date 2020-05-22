import WithDatabase from './with-database.js'

class WithAuth extends WithDatabase {
  connectedCallback() {
		super.connectedCallback()
		const $firebaseApp = document.querySelector(this.databaseSelector)

		if (window.firebase) {
			this.handleUserLoggedIn({
				detail: window.firebase.auth().currentUser
			})
		}

		if ($firebaseApp) {
			$firebaseApp.addEventListener('userLoggedIn', this.handleUserLoggedIn, false)
		}
	}

	disconnectedCallback() {
		super.disconnectedCallback()
		const $firebaseApp = document.querySelector(this.databaseSelector)
		if ($firebaseApp) {
			$firebaseApp.removeEventListener('userLoggedIn', this.handleUserLoggedIn, false)
		}
	}

	handleUserLoggedIn = (event) => {
		this.user = event.detail
		this.handleConnected()
	}
	handleConnected = () => {

	}
}

customElements.define('with-auth', WithAuth)

export default WithAuth
