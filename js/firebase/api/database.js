import { serializeList } from './serializer.js'

/* firebase auth, user things */
const onModels = (firebaseInstance, modelType = '' ) => {
	if (!firebaseInstance || !modelType) return

	return new Promise((resolv, reject) => {
		const ref = firebaseInstance.database().ref(`/${modelType}`)
		ref.on('value', (dataSnapshot) => {
			const data = serializeList(dataSnapshot)
			resolv(data)
			console.log(data)
		})
	})
}

export {
  onModels,
}
