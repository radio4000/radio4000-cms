import App from './app.js'
import Register from './register.js'
import Login from './login.js'
import Logout from './logout.js'
import User from './user.js'
import DeleteUser from './delete-user.js'
import AuthFlow from './auth-flow.js'
import AuthStatus from './auth-status.js'

customElements.define('firebase-app', App)
customElements.define('firebase-register', Register)
customElements.define('firebase-login', Login)
customElements.define('firebase-logout', Logout)
customElements.define('firebase-user', User)
customElements.define('delete-user', DeleteUser)
customElements.define('auth-flow', AuthFlow)
customElements.define('auth-status', AuthStatus)

export default {}
