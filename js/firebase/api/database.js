import {
	serializeList,
	serializeItem
} from './serializer.js'

/* firebase auth, user things */
const onModels = (firebaseInstance, modelType = '' ) => {
	console.log('firebaseInstance, modelType', firebaseInstance, modelType)
	if (!firebaseInstance || !modelType) return

	return new Promise((resolve, reject) => {
		const ref = firebaseInstance.database().ref(`/${modelType}`)
		ref.on('value', (dataSnapshot) => {
			const data = serializeList(dataSnapshot)
			resolve(data)
		})
	})
}

const onModel = (firebaseInstance, modelType = '', modelId = '') => {
	if (!firebaseInstance || !modelType) return

	return new Promise((resolve, reject) => {
		const ref = firebaseInstance
			.database().ref(`/${modelType}/${modelId}`)

		ref.on('value', (dataSnapshot) => {
			const data = serializeItem(dataSnapshot)
			resolve(data)
		})
	})
}

const onModelQuery = (firebaseInstance, modelType = '', modelSlug = '') => {
	if (!firebaseInstance || !modelType) return

	return new Promise((resolve, reject) => {
		const ref = firebaseInstance.database().ref(`/${modelType}`)
		ref.orderByChild('slug').equalTo(modelSlug).on('value', (dataSnapshot) => {
			const data = serializeList(dataSnapshot)[0]
			resolve(data)
		})
	})
}

const createModel = (firebaseInstance, modelType = '', modelData) => {
	const newModelRef = firebaseInstance.database().ref(`/${modelType}`)
	return newModelRef.push(modelData)
}
const deleteModel = (firebaseInstance, modelType = '', modelId)  => {
	const modelRef = firebaseInstance.database().ref(`/${modelType}/${modelId}`)
	return modelRef.remove()
}
const editModel = (firebaseInstance, modelType = '', modelId, modelData) => {
	const modelRef = firebaseInstance.database().ref(`/${modelType}/${modelId}`)
	return modelRef.update(modelData)
}

export {
  onModels,
	onModel,
	onModelQuery,
	createModel,
	deleteModel,
	editModel
}
