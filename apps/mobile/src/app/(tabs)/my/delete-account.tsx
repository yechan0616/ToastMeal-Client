import { useSession } from 'features/auth'
import { DeleteAccountForm } from 'features/profile'

export default function DeleteAccountScreen() {
  const { endSession } = useSession()
  return <DeleteAccountForm onDeleted={() => void endSession()} />
}
