import { useContext, useMemo } from 'react'
import { CATEGORY_ITEMS } from '../constants'
import { AppContext } from '../context/AppProvider'
import './CategoryList.css'


const CategoryList = ({todos}) => {

  const { selectedCategory, setSelectedCategory } = useContext(AppContext);

  const countByCategory = useMemo(() => {
    return todos.reduce((acc, todo) => ({ ...acc, [todo.category]: (acc[todo.category] || 0) + 1 }), 
    {
      personal: 0,
      company: 0,
      travel: 0,
      idea: 0,
    });
}, [todos]);

return (
  <div>
    <p>Categories</p>
    <div>
      {CATEGORY_ITEMS.map((item) => (
        <div key={item.id} className={`category-item ${selectedCategory === item.id ? 'selected' : ''}`}

          onClick={() => setSelectedCategory(item.id)} >
          {/* <input type="checkbox" id={item.id} /> */}
          <div className='category-name'>
            <label htmlFor={item.id} >{item.label}</label>
            <span className="category-count">
              {countByCategory[item.id] || 0}
            </span>
          </div>
        </div>
      ))}
    </div>
    Loc đẹp trai
  </div>
)
}

export default CategoryList
