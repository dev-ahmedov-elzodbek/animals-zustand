import { Modal, TextInput, Textarea, Button, Stack, Group } from '@mantine/core'
import { useState } from 'react'
import useAnimalsStore from '../store/useAnimalsStore'

function AddAnimalModal({ opened, onClose }) {
  // Zustand store dan addAnimal funksiyasini olamiz afandim
  // Redux da dispatch(addAnimal(...)) kerak edi va narigi loyhada qildik ham bunda esa to'g'ridan to'ri yozamiz chunki bu zustand
  // Zustand da to'g'ridan to'g'ri addAnimal(...) chaqiramiz bunda hammasini to'gidan to'g'richaqiramiz
  const addAnimal = useAnimalsStore(state => state.addAnimal)

  //  bu yerda form holatlarini chiqardik afandim
  const [name, setName] = useState('')
  const [species, setSpecies] = useState('')
  const [habitat, setHabitat] = useState('')
  const [image, setImage] = useState('')
  const [description, setDescription] = useState('')

  // songra tozalab yubordik negaki modal qayta ochilganda eski malumot qolib ketmasligi uchun
  const clearForm = () => {
    setName('')
    setSpecies('')
    setHabitat('')
    setImage('')
    setDescription('')
  }

  // bu yerda esa saqladik yani yani hayvonni qo'shdik afandim
  const handleSave = () => {
    if (!name.trim()) {
      alert('Iltimos, hayvon nomini kiriting!')
      return
    }

    // zustand store funksiyasini to'g'ridan to'g'ri chaqiramiz
    addAnimal({
      name,
      species,
      habitat,
      image: image || 'https://via.placeholder.com/300x200?text=Rasm+Yoq',
      description
    })

    clearForm()
    onClose()
  }

  const handleCancel = () => {
    clearForm()
    onClose()
  }

  return (
    <Modal
      opened={opened}
      onClose={handleCancel}
      title="Yangi Hayvon Qo'shish"
      size="md"
    >
      <Stack gap="sm">
        <TextInput
          label="Hayvon nomi"
          placeholder="Masalan: Sher"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <TextInput
          label="Ilmiy nomi (species)"
          placeholder="Masalan: Panthera leo"
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
        />
        <TextInput
          label="Yashash joyi (habitat)"
          placeholder="Masalan: Afrika sahrosi"
          value={habitat}
          onChange={(e) => setHabitat(e.target.value)}
        />
        <TextInput
          label="Rasm URL"
          placeholder="https://..."
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <Textarea
          label="Tavsif"
          placeholder="Hayvon haqida qisqacha ma'lumot..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={handleCancel}>Bekor qilish</Button>
          <Button color="green" onClick={handleSave}>Saqlash</Button>
        </Group>
      </Stack>
    </Modal>
  )
}

export default AddAnimalModal

