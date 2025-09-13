import './index.css'
import Header from './header'
import Content from './content'
import Box from './Box'

function App() {
  return (
    <>
      <div>
        <Header />
        <Content />
        <div className='flex w-full items-center justify-center '>
          <Box />
          <Box />
          <Box />
          <Box />
        </div>
      </div>
    </>
  )
}

export default App
