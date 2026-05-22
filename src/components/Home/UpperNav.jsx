
import logo from "../../assets/logo.png";
import { useTranslation } from "react-i18next";
function UpperNav() {
    const { t, i18n } = useTranslation();

  return (
    <div className='up-nav'>
        <div className="first">
            <p>{t("UpNav.School Name")}</p>
            <i className="ri-mail-fill"></i>
            <span><p>durgalaxmi2030@gmail.com</p></span>
        </div>
        <div className="second">
            <div className="left">
              <a href="/"><img src={logo} alt="logo " /></a>  
                <div className="text">
                    <h2>{t("UpNav.School Name")}</h2>
                    <p>{t("UpNav.Address")}</p>
                </div>
            
            </div>
            
            <div className="right">
                <p>{t("UpNav.Select Language")}</p>
                <div className="image">
                    <img  onClick={() => {
    i18n.changeLanguage("ne");
    localStorage.setItem("lang", "ne");
  }} src="/NavbarImg/NepalLogo.jpg" alt="nepal flag" />
                    <img onClick={() => {
    i18n.changeLanguage("en");
    localStorage.setItem("lang", "en");
  }} src="/NavbarImg/englishLogo.png" alt="uk flag" />
                </div>
            </div>

        </div>

    </div>
  )
}

export default UpperNav