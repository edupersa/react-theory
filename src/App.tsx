
import styles from './App.module.css';
import Header from './components/Header/Header';

function App() {
  console.log('App rendered')
  return (
    <div className={styles.container}>
      <Header></Header>
      <main>
        <p>This is the main content of the application.</p>
      </main>
    </div>
  )
}

export default App
