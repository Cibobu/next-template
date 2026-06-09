import { useRouter } from "next/router";
import { FC } from "react";

const ListPage: FC = () => {
  const router = useRouter()

  return (
    <div>
      <div style={{display:'flex', flexDirection:'row', justifyContent: 'space-between'}}>
        <span>Upstream List View</span>
        <button onClick={()=>router.push("/dashboard/master-data/create")}>add new record</button>
      </div>
      <table style={{border: '1px solid #f97316', width: '100%'}}>
        <thead>
          <tr>
            <td>record name</td>
            <td colSpan={2}>operations</td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Upstream Item A</td>
            <td><button onClick={()=>router.push("/dashboard/master-data/1/detail")}>view</button></td>
            <td><button onClick={()=>router.push("/dashboard/master-data/1/edit")}>modify</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default ListPage
