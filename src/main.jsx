import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ReactDom from "react-dom/client";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import AddRole from "./components/Dashboard/AddRole.jsx";
import Sidebar from "./components/Dashboard/Sidebar.jsx";
import LoginPage from "./components/loginscreen/loginPage.jsx";
import SignUp from "./components/Loginscreen/SignUp.jsx";
import Profile from "./components/Dashboard/Profile.jsx";
import RoleList from "./components/Dashboard/RoleList.jsx";
import ImportApplication from "./components/Dashboard/ImportApplication.jsx";
import AddEmployee from "./components/Dashboard/AddEmployee.jsx";
import EmployeeList from "./components/Dashboard/EmployeeList.jsx";
import SidebarHome from "./Pages/SidebarHome.jsx";
import AdminDashboard from "./components/Dashboard/AdminDashbord.jsx";
import Accordion from "./components/Dashboard/Accordion.jsx";
import TermConditoin from "./components/Dashboard/TermCandition.jsx";
import PrivacyPolicy from "./components/Dashboard/Privacypolicy.jsx";
import Abouts from "./components/Dashboard/Abouts.jsx";
import Settings from "./components/Dashboard/Settings.jsx";
import UploadDump from "./components/Dashboard/Uploaddump.jsx";
import AddCategory from "./components/Dashboard/AddCategory.jsx";
import CategoryList from "./components/Dashboard/CategoryList.jsx";
import AddSubCategory from "./components/Dashboard/AddSubCategory.jsx";
import SubCategoryList from "./components/Dashboard/SubCategoryList.jsx";
import AddProduct from "./components/Dashboard/AddProduct.jsx";
import ProductList from "./components/Dashboard/ProductList.jsx";
import Editor from "./components/TextEditor/Editor.jsx";
import Faq from "./components/Dashboard/faq.jsx";
import CategoryLoan from "./components/Dashboard/CategoryLoan.jsx";
import CategoryLoanList from "./components/Dashboard/CategoryLoanList.jsx";
import Enquiry from "./components/Dashboard/Enquiry.jsx";
import SeniorManager from "./components/RoleManager/SeniorManager.jsx";
import Manager from "./components/RoleManager/Manager.jsx";
import TeamLeader from "./components/RoleManager/TeamLeader.jsx";
import TeleCaller from "./components/RoleManager/Telecaller.jsx";
import ApplyList from "./components/RoleManager/ApplyList.jsx";
import IciciBank from "./components/CreditCardForm/IciciBank.jsx";
import SbiBank from "./components/CreditCardForm/SbiBank.jsx";
import AmericanExpress from "./components/CreditCardForm/AmericanExpress.jsx";
import StandarBank from "./components/CreditCardForm/StandardBank.jsx";
import YesBank from "./components/CreditCardForm/YesBank.jsx";
import KotakMahindra from "./components/CreditCardForm/KotakMahindra.jsx";
import HdfcCreditCard from "./components/CreditCardForm/HdfcCreditCard.jsx";
import HdfcCreditCardAssist from "./components/CreditCardForm/HdfcCreditCardAssist.jsx";
import SbiCreditCard from "./components/CreditCardForm/SbiCreditCard.jsx";
import SbiCreditCardNext from "./components/CreditCardForm/SbiCreditCardNext.jsx";
import IndusCreditCard from "./components/CreditCardForm/IndusCreditCard.jsx";
import IndusCreditCardNext from "./components/CreditCardForm/IndusCreditCardNext.jsx";
import IdfcCreditCard from "./components/CreditCardForm/IdfcCreditCard.jsx";
import IdfcCreditCardNext from "./components/CreditCardForm/IdfcCreditCardNext.jsx";
import AuCreditCard from "./components/CreditCardForm/AuCreditCard.jsx";
import AuCreditCardNext from "./components/CreditCardForm/AuCreditCardNext.jsx";
import HsbcCreditCard from "./components/CreditCardForm/HsbcCreditCard.jsx";
import HsbcCreditCardNext from "./components/CreditCardForm/HsbcCreditCardNext.jsx";
import FedralCreditCard from "./components/CreditCardForm/FedralCreditCard.jsx";
import FedralCreditCardNext from "./components/CreditCardForm/FedralCreditCardNext.jsx";
import BarodaCreditCard from "./components/CreditCardForm/BarodaCreditCard.jsx";
import BarodaCreditCardNext from "./components/CreditCardForm/BarodaCreditCardNext.jsx";
import YasCreditCard from "./components/CreditCardForm/YasCreditCard.jsx";
import YasCreditCardNext from "./components/CreditCardForm/YasCreditCardNext.jsx";
import KotakCreditCard from "./components/CreditCardForm/KotakCreditCard.jsx";
import KotakCreditCardNext from "./components/CreditCardForm/KotakCreditCardNext.jsx";
import IciciCreditCard from "./components/CreditCardForm/IciciCreditCard.jsx";
import IciciCreditCardNext from "./components/CreditCardForm/IciciCreditCardNext.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path="/" element={<LoginPage />}></Route>
      <Route path="/admin/signup" element={<SignUp />}></Route>
      <Route path="/dashboard" element={<SidebarHome />}>
        <Route path="/dashboard" element={<AdminDashboard />}></Route>
        <Route path="/dashboard/AccordionRole" element={<Accordion />}></Route>
        <Route path="/dashboard/add_role" element={<AddRole />}></Route>
        <Route path="/dashboard/Role_List" element={<RoleList />}></Route>
        <Route path="/dashboard/UserProfile" element={<Profile />}></Route>
        <Route path="/dashboard/Employee" element={<AddEmployee />}></Route>
        <Route path="/dashboard/policy" element={<PrivacyPolicy />}></Route>
        <Route path="/dashboard/about" element={<Abouts />}></Route>
        <Route path="/dashboard/setting" element={<Settings />}></Route>
        <Route path="/dashboard/uploaddump" element={<UploadDump />}></Route>
        <Route path="/dashboard/addcategory" element={<AddCategory />}></Route>
        <Route path="/dashboard/addproduct" element={<AddProduct />}></Route>
        <Route path="/dashboard/productlist" element={<ProductList />}></Route>
        <Route path="/dashboard/editor" element={<Editor />}></Route>
        <Route path="/dashboard/faq" element={<Faq />}></Route>
        <Route path="/dashboard/enquiry" element={<Enquiry />}></Route>
        <Route path="/dashboard/manager" element={<Manager />}></Route>
        <Route path="/dashboard/teamleader" element={<TeamLeader />}></Route>
        <Route path="/dashboard/telecaller" element={<TeleCaller />}></Route>
        <Route path="/dashboard/applylist" element={<ApplyList />}></Route>
        <Route path="/dashboard/icicibank" element={<IciciBank />}></Route>
        <Route path="/dashboard/sbibank" element={<SbiBank />}></Route>
        <Route path="/dashboard/standardbank" element={<StandarBank />}></Route>
        <Route path="/dashboard/yesbank" element={<YesBank />}></Route>
        <Route
          path="/dashboard/kotakmahindra"
          element={<KotakMahindra />}
        ></Route>
        <Route
          path="/dashboard/americanexpress"
          element={<AmericanExpress />}
        ></Route>
        <Route
          path="/dashboard/seniormanager"
          element={<SeniorManager />}
        ></Route>
        <Route
          path="/dashboard/categoryloan"
          element={<CategoryLoan />}
        ></Route>
        <Route
          path="/dashboard/categoryloanlist"
          element={<CategoryLoanList />}
        ></Route>
        <Route
          path="/dashboard/addsubcategory"
          element={<AddSubCategory />}
        ></Route>
        <Route
          path="/dashboard/subcategorylist"
          element={<SubCategoryList />}
        ></Route>
        <Route
          path="/dashboard/categorylist"
          element={<CategoryList />}
        ></Route>
        <Route
          path="/dashboard/Term&Condition"
          element={<TermConditoin />}
        ></Route>

        <Route
          path="/dashboard/ListEmployee"
          element={<EmployeeList />}
        ></Route>
        <Route
          path="/dashboard/Application"
          element={<ImportApplication />}
        ></Route>

        <Route
          path="/dashboard/hdfccreditcard"
          element={<HdfcCreditCard />}
        ></Route>

        <Route
          path="/dashboard/hdfccreditcardassist"
          element={<HdfcCreditCardAssist />}
        ></Route>
        <Route
          path="/dashboard/sbi_credit_card"
          element={<SbiCreditCard />}
        ></Route>
        <Route
          path="/dashboard/sbi_credit_card_next"
          element={<SbiCreditCardNext />}
        ></Route>
        <Route
          path="/dashboard/indus_bank_credit_card"
          element={<IndusCreditCard />}
        ></Route>
        <Route
          path="/dashboard/indus_bank_credit_card_next"
          element={<IndusCreditCardNext />}
        ></Route>
        <Route
          path="/dashboard/idfc_bank_credit_card"
          element={<IdfcCreditCard />}
        ></Route>
        <Route
          path="/dashboard/idfc_bank_credit_card_next"
          element={<IdfcCreditCardNext />}
        ></Route>
        <Route
          path="/dashboard/au_bank_credit_card"
          element={<AuCreditCard />}
        ></Route>
        <Route
          path="/dashboard/au_bank_credit_card_next"
          element={<AuCreditCardNext />}
        ></Route>
        <Route
          path="/dashboard/hsbc_bank_credit_card"
          element={<HsbcCreditCard />}
        ></Route>
        <Route
          path="/dashboard/hsbc_bank_credit_card_next"
          element={<HsbcCreditCardNext />}
        ></Route>
        <Route
          path="/dashboard/fedral_bank_credit_card"
          element={<FedralCreditCard />}
        ></Route>
        <Route
          path="/dashboard/fedral_bank_credit_card_next"
          element={<FedralCreditCardNext />}
        ></Route>
        <Route
          path="/dashboard/baroda_bank_credit_card"
          element={<BarodaCreditCard />}
        ></Route>
        <Route
          path="/dashboard/baroda_bank_credit_card_next"
          element={<BarodaCreditCardNext />}
        ></Route>
        <Route
          path="/dashboard/yas_bank_credit_card"
          element={<YasCreditCard />}
        ></Route>
        <Route
          path="/dashboard/yes_bank_credit_card_next"
          element={<YasCreditCardNext />}
        ></Route>

        <Route
          path="/dashboard/Kotak_bank_credit_card"
          element={<KotakCreditCard />}
        ></Route>
        <Route
          path="/dashboard/Kotak_bank_credit_card_next"
          element={<KotakCreditCardNext />}
        ></Route>
        <Route
          path="/dashboard/icici_bank_credit_card"
          element={<IciciCreditCard />}
        ></Route>
        <Route
          path="/dashboard/icici_bank_credit_card_next"
          element={<IciciCreditCardNext />}
        ></Route>
      </Route>
    </Route>
  )
);

ReactDom.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router}>
      <App />
    </RouterProvider>
  </React.StrictMode>
);
