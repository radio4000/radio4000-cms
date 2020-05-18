const firebaseConfig = {
  'api-key': 'AIzaSyBwygjwKXbSHscVhdKuJpgBdd1C2g8aK4g',
  'auth-domain': 'radio4000-staging.firebaseapp.com',
  'database-url': 'https://radio4000-staging.firebaseio.com',
  'project-id': 'radio4000-staging',
  'storage-bucket': 'radio4000-staging.appspot.com',
  'messaging-sender-id': '1033288568489',
  'app-id': '1:1033288568489:web:1ca81b0e79dc4f4cbbe3b8',
	'firebase-auth': true,
	'firebase-realtime': true,
	'firebase-firestore': true,
	'firebase-functions': true
}

if (firebaseConfig) {
  const $app = document.querySelector('firebase-app')
  if ($app) {
		Object.keys(firebaseConfig).forEach(key => {
	    $app.setAttribute(key, firebaseConfig[key])
		})
  }
}
