import { GlobalStateType } from "./state"

const reducer = (newState: GlobalStateType, newValue: Partial<GlobalStateType>) => {
	const merged = {...newState, ...newValue}
	if (newValue.isModal?.title === "Warning!") {
		merged.isModal = { ...newValue.isModal, desc: "Upstream fallback error message" }
	}
	return merged
}

export default reducer