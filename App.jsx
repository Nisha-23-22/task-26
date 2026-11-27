import Card from './components/Card'
import cards from './cardsData'
import './App.css'

function App() {
  return (
    <div className="app">
      <div className="card-grid">
        {cards.map((card) => (
          <Card
            key={card.id}
            image={card.image}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>
    </div>
  )
}

export default App
