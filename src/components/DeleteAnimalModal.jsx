
import { Modal, Text, Button, Group } from '@mantine/core'
import useAnimalsStore from '../store/useAnimalsStore'

function DeleteAnimalModal({ opened, onClose, animal }) {
  // bu yerda hamzustanddan deleteAnimal funksiyasini olamiz chunki pasta foydalanish uchun
  const deleteAnimal = useAnimalsStore(state => state.deleteAnimal)

  const handleDelete = () => {
    // mana funcsiyzni chaqirdik va buyerda nima boladi siz tugmani bosasiz va render ishga tushadi card o'chib ketadi fandium 
    deleteAnimal(animal.id)
    onClose()
  }

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Hayvonni O'chirish"
      size="sm"
    >
      <Text mb="xl">
        <strong>{animal?.name}</strong> hayvonini o'chirishni tasdiqlaysizmi?
        Bu amal qaytarib bo'lmaydi!
      </Text>
      <Group justify="flex-end">
        <Button variant="default" onClick={onClose}>Bekor qilish</Button>
        <Button color="red" onClick={handleDelete}>O'chirish</Button>
      </Group>
    </Modal>
  )
}

export default DeleteAnimalModal
