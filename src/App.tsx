import Reveal from "./components/Reveal"
function App() {

  return (
    <>
      <section className="min-h-screen w-full flex items-center justify-center">
        <div className="max-w-2xl space-y-6">
          <Reveal>

            <h1 className="text-6xl font-bold">Hello, World!</h1>
          </Reveal>

          <Reveal>

            <span className="text-xl text-gray-600 mt-4 inline-block">I'm Chidinma. A frontend Developer.</span>
          </Reveal>

          <Reveal>

            <p className="text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque nobis aliquid saepe numquam cumque incidunt. Voluptatum, error hic. Ut, nemo tempore commodi consequuntur non nobis sint aliquam cumque distinctio aspernatur sed ipsa possimus autem adipisci! Beatae, culpa id! A, debitis?</p>
          </Reveal>
        </div>
      </section>

      <section className="min-h-screen px-20 py-10">
        <Reveal>

          <h2 className="text-4xl font-bold mb-4">About Me</h2>
        </Reveal>
        <Reveal>
          <p className="text-lg text-gray-700">
            I'm a passionate frontend developer with experience in creating modern web applications. I love working with React and TypeScript to build efficient and user-friendly interfaces.
          </p>
        </Reveal>

      </section>

      <section className="min-h-screen px-20 py-10">
        <Reveal>

          <h2 className="text-4xl font-bold mb-4">Projects</h2>
        </Reveal>

        <Reveal>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab dolor necessitatibus aliquam voluptatibus possimus quisquam cum nobis veritatis illo harum minus architecto, accusamus tenetur dolores consequatur enim consectetur tempore ut earum explicabo dolorem neque, reiciendis quia sit. Facilis ipsum dicta saepe, dignissimos officiis unde accusantium corporis architecto doloribus a quos perferendis mollitia sunt modi dolor? Obcaecati vero adipisci commodi praesentium?</p>
        </Reveal>

      </section>


    </>
  )
}

export default App
