import Chartsection from "./Chartsection";
import Statsgrid from "./Statsgrid";
import Tablesection from "./Tablesection";
const Dash = () => {
  return (
    <div className="space-y-6">
      {/* Stats at the top */}
      <Statsgrid />

      {/* Chart section */}
      <Chartsection />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
<div className="xl:col-span-2">
  <Tablesection/>
</div>
       

      </div>
    </div>
  );
};

export default Dash;
