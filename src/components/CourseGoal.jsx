import ButtonComponent from './ButtonComponent';
import './CourseGoal.css'
import { useState } from 'react';
import { EXAMPLES } from '../data/coreConcepts';


export default function CourseGoal({title = 'Software Engineering', description = 'Aprender profundamente o mundo do FE'}) {
  // posso ter aqui funcoes e variaveis normalmente

  // hooks do react: useState
  // 1º o valor do momento, 2º a função para atualizá-lo
  const [myCourse, setMyCourse] = useState();
  
  function handleClick(message) {
    setMyCourse(message);
  }

  return (
    <div className="course-goal">
    
      <h2>TITLE: {title}</h2>
      <p>DESCRIPTION: {description}</p>

      <menu className="d-flex justify-content-center gap-3">
       
       <ButtonComponent isActive={myCourse === 'jsx'}      
        functionForClick={() => handleClick('jsx')}>JSX</ButtonComponent>

       <ButtonComponent isActive={myCourse === 'props'} functionForClick={() => handleClick('props')}>Props</ButtonComponent>

       <ButtonComponent isActive={myCourse === 'state'}  functionForClick={() => handleClick('state')}>State</ButtonComponent>
      
      </menu>

      <div>
          <p>{EXAMPLES[myCourse]?.title}</p>
          <p>{EXAMPLES[myCourse]?.description}</p>
        </div>
    </div>
  );
}