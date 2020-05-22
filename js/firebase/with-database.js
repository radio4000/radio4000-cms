class WithDatabase extends HTMLElement {
	databaseSelector = 'firebase-app'

  connectedCallback() {
		const $firebaseApp = document.querySelector(this.databaseSelector)
		if (window.firebase) {
			this.handleDatabaseReady({
				detail: window.firebase
			})
		}

		if ($firebaseApp) {
			$firebaseApp.addEventListener('firebaseReady', this.handleDatabaseReady, false)
		}
	}

	disconnectedCallback() {
		const $firebaseApp = document.querySelector(this.databaseSelector)
		if ($firebaseApp) {
			$firebaseApp.removeEventListener('firebaseReady', this.handleDatabaseReady, false)
		}
	}

	handleDatabaseReady = ({detail}) => {
		this.firebase = detail
		this.handleConnected()
	}

	handleConnected = () => {}
}

customElements.define('with-database', WithDatabase)

export default WithDatabase
