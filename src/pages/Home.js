import supabase from '../config/supabaseClient'
import { useEffect, useState } from 'react'
import SmoothieCard from '../components/SmoothieCard'

const Home = () => {
  const [smoothies, setSmoothies] = useState([])
  const [loading, setLoading] = useState(true)
  const [orderBy, setOrderBy] = useState('created_at')

  useEffect(() => {
    const fetchSmoothies = async () => {
      const { data, error } = await supabase.from('smoothies').select('*').order(orderBy, { ascending: false })
      if (error) {
        console.error('Error fetching smoothies:', error)
        setLoading('Could not fetch the smoothies')
      } else {
        setSmoothies(data)
        setLoading(false)
      }
    }
    fetchSmoothies()

  }, [orderBy])

  const handleDelete = (id) => {
    setSmoothies(prevSmoothies => {
      return prevSmoothies.filter(sm => sm.id !== id)
    })
  }

  return (
    <div className="page home">
      {loading ? (
        <p>{loading}</p>
      ) : (
        <div className="smoothies">
          {/* order by buttons */}
          <div className="order-by">
            <p>Order by:</p>
            <button 
              className={orderBy === 'created_at' ? 'active' : ''}
              onClick={() => setOrderBy('created_at')}>Time Created</button>
            <button 
              className={orderBy === 'title' ? 'active' : ''}
              onClick={() => setOrderBy('title')}>Title</button>
            <button 
              className={orderBy === 'rating' ? 'active' : ''}
              onClick={() => setOrderBy('rating')}>Rating</button>
          </div>
          <div className="smoothie-grid">
            {smoothies.map(smoothie => (
              <SmoothieCard 
                key={smoothie.id} 
                smoothie={smoothie} 
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Home