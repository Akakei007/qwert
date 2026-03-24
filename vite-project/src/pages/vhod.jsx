

import style from "./vhod.module.css"

export function Vhod() {

  return (
    <div className={style.container}>
      <div className={style.menu}>
        <div className={style.line}>
            <p className={style.login}>Login</p></div>
          <div className={style.log_items}><p className={style.Password}>Password</p></div>
          <div className={style.niz_block}>
            <div className={style.Log_in}>log in</div>
            <div className={style.reg}>Registration</div>
          </div>
        </div>

      </div>
  )
}
