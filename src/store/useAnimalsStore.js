// Zustand Store  Redux Toolkit dan farqli ravishda ancha sodda
// Redux da action, reducer, dispatch kerak boladilekin 
// Zustand da faqat bitta create() funksiyasi yetarli boladi afandim

import { create } from 'zustand'
import initialAnimals from '../data/animals'

//  store yaratish 
const useAnimalsStore = create((set) => ({
  // state hayvonlar ro'yxati
  animals: initialAnimals,

  // bemalol hayvon qo'shoring afandim
  addAnimal: (newAnimalData) => {
    set((state) => {
      //hayvonlar uchun yangi id yaratamiz negaki har bir elementni ochirganda qoshganda va tahrirlaganda osha iddagi element boyicha boladi
      // agar id bermasa bizda xatolik bo'ladi yani qaysi birini ozgartirishni bilamaydi va xatolik beradi hozir bu yerda har biriga id berilgan va 
      // agar siz yangi qo'shadigan bolsangiz unga ham alohida id berdi eng kottasiga 1 ta qo'shib ketadi
      const newId = state.animals.length > 0
        ? Math.max(...state.animals.map(a => a.id)) + 1
        : 1
      return {
        animals: [...state.animals, { id: newId, ...newAnimalData }]
      }
    })
  },

  //bu yerda esa siz hayvon tahrirlaysiz afandim
  editAnimal: (updatedAnimal) => {
    set((state) => ({
      animals: state.animals.map(animal =>
        animal.id === updatedAnimal.id ? updatedAnimal : animal
      )
    }))
  },

  //bu yerda esa siz hayvon ochirasiz afandim
  deleteAnimal: (id) => {
    set((state) => ({
      animals: state.animals.filter(animal => animal.id !== id)
    }))
  }
}))

export default useAnimalsStore
