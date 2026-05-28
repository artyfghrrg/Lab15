import { Route, Routes } from 'react-router-dom';
import './style.css';
function News(){
        return(
            <p><h1>News</h1></p>
        )
    }

function About(){
    return(
            <h1>Южный федеральный университет</h1>
        )
}
function contact(){
    return(
            <h2>8 800 555 34 72</h2>
        )
}
export function Main(){
    return <div class="main">
        <div class="main_container">
        <section class="flex-center"><img src="https://i.pinimg.com/736x/7c/9f/dc/7c9fdcdce66e4f702d8db5a83910fe17.jpg" width={210} alt="" /></section>
        <article class="flex-center">
            <Routes>
                <Route path='/news'element={<News/>} />
                <Route path='/about'element={<Abou/>} />
                <Route path='/contacts'element={<Contacts/>} />
                 <Route path='*'element={<h3>Некоректная ссылка</h3>} />
            </Routes>
        </article>
        <aside class="flex-center"></aside>
    </div>
    </div>
}

export default Main;