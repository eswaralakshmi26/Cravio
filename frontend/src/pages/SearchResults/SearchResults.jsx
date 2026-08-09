import React, { useContext } from 'react'
import { useSearchParams } from 'react-router-dom'
import './SearchResults.css'

import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../../components/FoodItem/FoodItem'

const SearchResults = () => {

    const { food_list } = useContext(StoreContext)

    const [searchParams] = useSearchParams()

    const searchTerm = searchParams.get("q") || ""

    const search = searchTerm.trim().toLowerCase()


    // Search by food name OR category
    const filteredFood = food_list.filter((item) => {

        const foodName = item.name
            ? item.name.toLowerCase()
            : ""

        const foodCategory = item.category
            ? item.category.toLowerCase()
            : ""


        return (
            foodName.includes(search) ||
            foodCategory.includes(search) ||

            // Allows "desserts" to match "dessert"
            foodCategory.includes(
                search.endsWith("s")
                    ? search.slice(0, -1)
                    : search
            )
        )
    })


    console.log("Search:", search)
    console.log("Filtered food:", filteredFood)


    return (

        <div className="search-results">

            <h2>
                Search results for "{searchTerm}"
            </h2>


            {filteredFood.length > 0 ? (

                <div className="search-food-list">

                    {filteredFood.map((item, index) => (

                        <FoodItem
                            key={item._id || index}
                            id={item._id}
                            name={item.name}
                            description={item.description}
                            price={item.price}
                            image={item.image}
                        />

                    ))}

                </div>

            ) : (

                <div className="no-results">

                    <h3>
                        No food items found
                    </h3>

                    <p>
                        No food matches "{searchTerm}".
                    </p>

                </div>

            )}

        </div>
    )
}

export default SearchResults