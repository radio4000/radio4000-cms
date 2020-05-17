/*
   public method to init firebase app,
   and get a firebase instance with our config */
const initFirebaseApp = (config, callback) => {
    if (!window.firebase) {
	createFirebaseScript(config, callback)
    } else {
	return callback
    }
}

/* insert firebase script and give callback to onload */
const createFirebaseScript = (config, callback) => {
    const firebaseScript = document.createElement('script')
    firebaseScript.src = 'https://www.gstatic.com/firebasejs/7.14.2/firebase-app.js'
    firebaseScript.async = true
    firebaseScript.onload = () => {
	const firebaseApp = firebase.initializeApp(config)
	createFirebaseAuthScript(() => {
	    createFirestoreScript(() => {
		createFirebaseFunctionsScript(() => {
		    callback(firebaseApp)
		})
	    })
	})
    }
    document.body.appendChild(firebaseScript)
}

/* we also need firebase auth, give it the callback,
   for when it is ready */
const createFirebaseAuthScript = (callback) => {
    const firebaseAuthScript = document.createElement('script')
    firebaseAuthScript.src = 'https://www.gstatic.com/firebasejs/7.14.2/firebase-auth.js'
    firebaseAuthScript.async = true
    firebaseAuthScript.onload = () => {
	callback()
    }
    document.body.appendChild(firebaseAuthScript)
}

/* we also need firestore, give it the callback,
   for when it is ready */
const createFirestoreScript = (callback) => {
    const firestoreScript = document.createElement('script')
    firestoreScript.src = 'https://www.gstatic.com/firebasejs/7.14.2/firebase-firestore.js'
    firestoreScript.async = true
    firestoreScript.onload = () => callback()
    document.body.appendChild(firestoreScript)
}

const createFirebaseFunctionsScript = (callback) => {
    const firebaseFunctionsScript = document.createElement('script')
    firebaseFunctionsScript.src = 'https://www.gstatic.com/firebasejs/7.14.2/firebase-functions.js'
    firebaseFunctionsScript.async = true
    firebaseFunctionsScript.onload = () => callback()
    document.body.appendChild(firebaseFunctionsScript)
}

export {
    initFirebaseApp
}
