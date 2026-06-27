
import styles from './LoadingApp.module.css';

function IsLoading() {
  return (
   <div className={styles.loadingApp}>
      <div className={styles.loadingText}>Is loading...</div>
      <div className={styles.loadingBar}></div>
    </div>
  )
}

export default IsLoading