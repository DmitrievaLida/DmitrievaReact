function ToDo(props){
	return(
		<div class="block">
			<h2>{props.title}</h2>
            <img src={props.img}/>
			<p>{props.text}</p>
		</div>
		  );
}

ReactDOM.render(<div>
	<h1 class="title">Что вам необходимо?</h1>
        <div class="main_block">
		    <ToDo title="Первый блок" text='Lorem ipsum dolor sit amet consectetur' img="src/images/f3.png"/>
			<ToDo title="Второй блок" text='Lorem ipsum dolor sit amet consectetur' img="src/images/f4.png"/>
			<ToDo title="Третий блок" text='Lorem ipsum dolor sit amet consectetur' img="src/images/f5.png"/>				
		</div>
		       </div>,document.getElementById("app"))

