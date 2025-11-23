import React from 'react'
import Section1 from './components/Section1/Section1';
import Section2 from './components/Section2/Section2';

const App = () => {

  const users = [
    {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29ya2luZyUyMHdvbWVufGVufDB8fDB8fHww', 
      intro:'',
      color:'RoyalBlue',
      tag:'Satisfied'
    },
    {
      img:'https://media.licdn.com/dms/image/v2/D4D03AQEYKh5NQ_NLvg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1713274755079?e=1765411200&v=beta&t=NCp51ugcUVy1FhZ0OpD1NkEb5IVOPWsCNnG_Sia-ozk',
      intro:'',
      color:'orange',
      tag:'UnderServed'
    },
    {
      img:'https://images.unsplash.com/photo-1573165850883-9b0e18c44bd2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cHJvZmVzc2lvbmFsJTIwd29tYW58ZW58MHx8MHx8fDA%3D', 
      intro:'',
      color:'LightBlue',
      tag:'UnderBanked'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1672691612717-954cdfaaa8c5?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmVzc2lvbmFsJTIwd29tYW58ZW58MHx8MHx8fDA%3D',
      intro: '',
      color:'LightGreen',
      tag: 'Average'
    }
  ]



  return (
    <div>
     <Section1 users={users}/>
     <Section2 />
    </div>
  )
}

export default App
