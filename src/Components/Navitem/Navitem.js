// تصحيح الاستيراد ليتطابق مع اسم الملف الفعلي
import './Navitem.css';


const Navitem = (props) => {
  return (
    <li class='nav-item'>

        {props.children}
      
    </li>
  )
}

const NavitemDropDown = (props) => {
  return (
    <li class='nav-item dropdown' >

        {props.children}
      
    </li>
  )
}

export default Navitem
export {NavitemDropDown}
