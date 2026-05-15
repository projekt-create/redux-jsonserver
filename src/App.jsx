import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { DeletDatareducer, EditDatareducer, GetDatareducer, GetUserDatareducer, PostDataReducer } from './reducer/Crudereducer'
import toast from 'react-hot-toast'

const App = () => {
  const dispatch = useDispatch()

  const { data, isLoading, isError, getError, postError, deleteError, user} = useSelector((state) => state.crud)
  const fakecards = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

  const [modal , setModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    phone: '',
    email: '',
    country: '',
    img: ''
  })
  const [editData, setEditData] = useState({
    id: null,
    name:  '',
    surname:  '',
    phone:  '',
    email:  '',
    country:  '',
    img:  ''
  })
  const [editModal, setEditModal] = useState(false)
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    dispatch(GetUserDatareducer(editId))
  }, [editId])

  useEffect(() => {
    setEditData(user)
  }, [user])

  useEffect(() => {
    dispatch(GetDatareducer())
  } , [])

  useEffect(() => {
    if (isError) {
      toast.error('Something went wrong')
    }
    if (getError) {
      toast.error('Something went wrong')
    }
    if (postError) {
      toast.error('Something went wrong')
    }
    if (deleteError) {
      toast.error('Something went wrong')
    }
  }, [isError, getError, postError, deleteError])

  const handleDelete = (id) => {
    dispatch(DeletDatareducer(id))
  }

  const handlePost = (data) => {
    dispatch(PostDataReducer(formData))
    setModal(false)
  }

  const handleEdit = (data) => {
    dispatch(EditDatareducer(editData))
    setEditModal(false)
  }

  return (
    <div className='w-full min-h-screen flex flex-col justify-center bg-linear-to-b from-blue-950 to-blue-900'>
      <div className='w-3/4 h-20 mx-auto mt-10 flex items-center justify-between bg-white rounded-lg px-4 py-2'>
        <h1 className='text-2xl font-bold text-blue-900'>Redux-CRUD App</h1>
        <button  type='button' onClick={() => setModal(true)} className='bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded'>+Add Data</button>
      </div>
      <div className='w-3/4 mx-auto mt-10 flex flex-wrap justify-center gap-4'>
        {
          isLoading ? (
            fakecards.map((card) => (
              <div key={card} className='w-56 h-80 bg-gray-300 rounded-lg p-4 animate-pulse'>
                <div className='w-full h-1/2 flex flex-col items-center justify-between bg-gray-500 rounded-lg'></div>
                <div className='w-1/2 h-1/5 m-auto bg-gray-400 rounded-lg'></div>
                <div className='w-1/2 h-1/5 m-auto bg-gray-400 rounded-lg'></div>
              </div>
            ))
          ) : (
            data.map((item) => (
              <div key={item?.id} className='w-56 h-80 bg-white rounded-lg shadow-md flex flex-col p-4'>
                <img src={item?.img} alt={item?.name} className='w-full h-1/2 rounded-lg' />
                <h2 className='text-xl font-bold text-blue-900'>{item?.name}</h2>
                <p className='text-gray-600'>{item?.username}</p>
                <p className='text-gray-600'>{item?.phone}</p>
                <p className='text-gray-600'>{item?.country}</p>
                <p className='text-gray-600'>{item?.email}</p>
                <div className='mt-auto flex items-center justify-between'>
                  <button onClick={() => handleDelete(item?.id)} className='bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded'>Delete</button>
                  <button type='button' onClick={() => {setEditModal(true); setEditId(item?.id)}} className='bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded'>Edit</button>
                </div>
              </div>
            ))
          )
        }
      </div>
      {
        modal && (
          <div className='fixed w-full h-full flex items-center justify-center backdrop-blur-sm'>
            <div className='bg-white rounded-lg p-4'>
              <button type='button' onClick={() => setModal(false)} className='bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded'>Close</button>
              <h2 className='text-xl font-bold text-blue-900'>Add Data</h2>
              <form onSubmit={(e) => handlePost(e)} className='flex flex-col gap-4'>
                <input type="text" onChange={(e) => setFormData({...formData, name: e.target.value})} value={formData?.name} placeholder='Name' required/>
                <input type="text" onChange={(e) => setFormData({...formData, surname: e.target.value})} value={formData?.surname} placeholder='Surname' required/>
                <input type="number" onChange={(e) => setFormData({...formData, phone: e.target.value})} value={formData?.phone} laceholder='Phone' required/>
                <input type="email" onChange={(e) => setFormData({...formData, email: e.target.value})} value={formData?.email} placeholder='Email' required/>
                <input type="text" onChange={(e) => setFormData({...formData, country: e.target.value})} value={formData?.country} placeholder='Country' required/>
                <input type="url" onChange={(e) => setFormData({...formData, img: e.target.value})} value={formData?.img}  placeholder='Image' required/>
                <button type='submit' className='bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded'>Submit</button>
              </form>
            </div>
          </div>
        )
      }
      {
        editModal && (
          <div className='fixed w-full h-full flex items-center justify-center backdrop-blur-sm'>
            <div className='bg-white rounded-lg p-4 flex flex-col gap-4'>
              <button type='button' onClick={() => setEditModal(false)} className='bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded'>Close</button>
              <form onSubmit={() => handleEdit()} className='flex flex-col gap-4'>
                <input className='border border-amber-500 rounded-2xl px-5' type="text" onChange={(e) => setEditData({...editData, name: e.target.value})} value={editData?.name} placeholder='Name' required/>
                <input className='border border-amber-500 rounded-2xl px-5' type="text" onChange={(e) => setEditData({...editData, surname: e.target.value})} value={editData?.surname} placeholder='Surname' required/>
                <input className='border border-amber-500 rounded-2xl px-5' type="tel" onChange={(e) => setEditData({...editData, phone: e.target.value})} value={editData?.phone} laceholder='Phone' required/>
                <input className='border border-amber-500 rounded-2xl px-5' type="email" onChange={(e) => setEditData({...editData, email: e.target.value})} value={editData?.email} placeholder='Email' required/>
                <input className='border border-amber-500 rounded-2xl px-5' type="text" onChange={(e) => setEditData({...editData, country: e.target.value})} value={editData?.country} placeholder='Country' required/>
                <input className='border border-amber-500 rounded-2xl px-5' type="url" onChange={(e) => setEditData({...editData, img: e.target.value})} value={editData?.img}  placeholder='Image' required/>
                <button type='submit' className='bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded'>Submit</button>
              </form>
            </div>
          </div>
        )
      }
    </div>
  )
}

export default App
