
import Card from './Card'

const MainSection = ({todo}) => {
  return (
  <>
  {
    todo.map((item)=>{
        return <Card  key={item._id} title={item.title} id={item._id}/>
    })
  }
  </>
  )
}

export default MainSection