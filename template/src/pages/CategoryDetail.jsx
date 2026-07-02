import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, Button, Table, Spinner, Alert, Badge } from 'react-bootstrap'
import axios from 'axios'

const BASE_URL = 'http://localhost:3001'

export default function CategoryDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  // TODO-09: Khai báo state: category (null), restaurants ([]), loading (true), error (null)
  const [category, setCategory] = useState(null)
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const [catRes, resRes] = await Promise.all([
          axios.get(`${BASE_URL}/categories`),
          axios.get(`${BASE_URL}/restaurants`),
        ])
        
        const foundCategory = catRes.data.find(c => String(c.id) === String(id))
        if (!foundCategory) {
          setError('Category not found.')
        } else {
          setCategory(foundCategory)
          const matchedRestaurants = resRes.data.filter(r => String(r.categoryId) === String(id))
          setRestaurants(matchedRestaurants)
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  // TODO-09: Hiển thị <Spinner> khi loading, <Alert variant="danger"> khi có lỗi
  if (loading) return <Spinner animation="border" />
  if (error) return <Alert variant="danger">{error}</Alert>

  return (
    <div>
      {/* TODO-09: Nút Back về '/categories' */}
      <Button variant="secondary" onClick={() => navigate('/categories')} className="mb-3">
        &larr; Back to Categories
      </Button>

      {/* TODO-09: Card hiển thị tên category trong <Badge> và số lượng nhà hàng */}
      <Card className="mb-4">
        <Card.Body>
          <h5>Category: <Badge bg="info">{category?.name}</Badge></h5>
          <p className="mb-0">Total Restaurants: {restaurants.length}</p>
        </Card.Body>
      </Card>

      {/* TODO-09: Table danh sách nhà hàng với cột: #, Name, Owner, Address, Price Range */}
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Owner</th>
            <th>Address</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {restaurants.map((r, i) => (
            <tr key={r.id}>
              <td>{i + 1}</td>
              <td>{r.name}</td>
              <td>{r.owner}</td>
              <td>{r.address}</td>
              <td>{r.priceMin} - {r.priceMax}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  )
}
