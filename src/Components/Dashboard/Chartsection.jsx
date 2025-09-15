import Revenuechart from "./Revenuechart";
import Saleschart from "./Saleschart";
const Chartsection = () => {
  return (
    <div className='grid grid-cols-1 xl:grid-cols-3 gap-6'>
      <div className='xl:col-span-2'>
        <Revenuechart/>

      </div>
      <div className="space-y-6">
        <Saleschart/>

      </div>
      
    </div>
  )
}

export default Chartsection
