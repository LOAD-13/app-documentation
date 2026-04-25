import Layout from '../../components/Layout'
import CodeBlock from '../../components/CodeBlock'
import Badge from '../../components/Badge'

const tocItems = [
  { id: 'nav-state', label: '1. Modelar el estado', level: 1 },
  { id: 'backstack', label: '2. Crear el backstack', level: 1 },
  { id: 'entry-provider-lambda', label: '3. EntryProvider (lambda)', level: 1 },
  { id: 'entry-provider-dsl', label: '4. EntryProvider (DSL)', level: 1 },
  { id: 'nav-display', label: '5. NavDisplay completo', level: 1 },
  { id: 'data-flow', label: '6. Flujo de datos', level: 1 },
]

const backStackCode = `data object ProductList
data class ProductDetail(val id: String)

@Composable
fun MyApp() {
    val backStack = remember { mutableStateListOf<Any>(ProductList) }
    backStack.add(ProductDetail(id = "ABC"))
    backStack.removeLastOrNull()
}`

const entryProviderLambdaCode = `entryProvider = { key ->
    when (key) {
        is ProductList -> NavEntry(key) { Text("Product List") }
        is ProductDetail -> NavEntry(
            key,
            metadata = mapOf("extraDataKey" to "extraDataValue")
        ) { Text("Product \${key.id}") }
        else -> NavEntry(Unit) { Text(text = "Invalid Key: \$it") }
    }
}`

const entryProviderDslCode = `entryProvider = entryProvider {
    entry<ProductList> { Text("Product List") }
    entry<ProductDetail>(
        metadata = mapOf("extraDataKey" to "extraDataValue")
    ) { key -> Text("Product \${key.id}") }
}`

const navDisplayCode = `data object Home
data class Product(val id: String)

@Composable
fun NavExample() {
    val backStack = remember { mutableStateListOf<Any>(Home) }

    NavDisplay(
        backStack = backStack,
        onBack = { backStack.removeLastOrNull() },
        entryProvider = { key ->
            when (key) {
                is Home -> NavEntry(key) {
                    ContentGreen("Welcome to Nav3") {
                        Button(onClick = { backStack.add(Product("123")) }) {
                            Text("Click to navigate")
                        }
                    }
                }
                is Product -> NavEntry(key) {
                    ContentBlue("Product \${key.id}")
                }
                else -> NavEntry(Unit) { Text("Unknown route") }
            }
        }
    )
}`

export default function UnderstandBasics() {
  return (
    <Layout tocItems={tocItems}>
      {/* Page header */}
      <div className="mb-8 pb-6 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="version">Navigation 3</Badge>
          <Badge variant="stable">Misma API en todas las versiones</Badge>
        </div>
        <h1 className="text-3xl font-bold text-[#073042] font-[Inter] mb-3">
          Comprende e implementa los conceptos básicos
        </h1>
        <p className="text-gray-600 text-base leading-relaxed">
          La API de Navigation 3 no cambió entre versiones — solo las dependencias.
          Todo el código de esta página aplica tanto a la versión OLD como a la NEW.
        </p>
      </div>

      {/* 1. Nav state */}
      <section className="mb-10">
        <h2 id="nav-state" className="text-xl font-semibold text-[#073042] font-[Inter] mb-3">
          1. Cómo modelar el estado de navegación
        </h2>
        <p className="text-gray-600 mb-4 leading-relaxed">
          El back stack es una simple <code className="bg-[#EFF7CF] text-[#073042] px-1.5 py-0.5 rounded text-sm font-[Space_Grotesk]">List&lt;T&gt;</code> de{' '}
          <strong>claves</strong> — no de contenido. Las claves son <code className="bg-[#EFF7CF] text-[#073042] px-1.5 py-0.5 rounded text-sm font-[Space_Grotesk]">data class</code>es serializables que identifican destinos.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: 'layers',
              title: 'Back stack como List<T>',
              desc: 'Una lista mutable de claves. Agregar una clave navega hacia adelante; remover la última retrocede.',
            },
            {
              icon: 'key',
              title: 'Claves, no contenido',
              desc: 'Las claves son data classes ligeras. El contenido de cada pantalla se resuelve lazily por el EntryProvider.',
            },
            {
              icon: 'data_object',
              title: 'Serializables con KotlinX',
              desc: 'Las claves deben ser serializables para que Navigation 3 pueda manejar el estado de procesos.',
            },
            {
              icon: 'memory',
              title: 'Estado observable',
              desc: 'NavDisplay observa el back stack reactivamente y re-renderiza cuando cambia.',
            },
          ].map((card) => (
            <div
              key={card.icon}
              className="bg-white rounded-xl border border-gray-200 p-4 hover:border-[#073042]/30 hover:shadow-sm transition-all"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#EFF7CF] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[#073042]" style={{ fontSize: '20px' }}>
                    {card.icon}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-[#073042] text-sm font-[Inter] mb-1">{card.title}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Backstack */}
      <section className="mb-10">
        <h2 id="backstack" className="text-xl font-semibold text-[#073042] font-[Inter] mb-3">
          2. Cómo crear una pila de actividades
        </h2>
        <p className="text-gray-600 mb-4 leading-relaxed">
          Declara el back stack con <code className="bg-[#EFF7CF] text-[#073042] px-1.5 py-0.5 rounded text-sm font-[Space_Grotesk]">remember {"{"} mutableStateListOf() {"}"}</code> y
          el destino inicial como primer elemento.
        </p>
        <CodeBlock filename="MyApp.kt" language="kotlin">
          {backStackCode}
        </CodeBlock>
      </section>

      {/* 3. Entry Provider lambda */}
      <section className="mb-10">
        <h2 id="entry-provider-lambda" className="text-xl font-semibold text-[#073042] font-[Inter] mb-3">
          3. Entry Provider — lambda con <code className="text-lg">when</code>
        </h2>
        <p className="text-gray-600 mb-4 leading-relaxed">
          El <code className="bg-[#EFF7CF] text-[#073042] px-1.5 py-0.5 rounded text-sm font-[Space_Grotesk]">entryProvider</code> es una lambda que recibe una clave y devuelve un{' '}
          <code className="bg-[#EFF7CF] text-[#073042] px-1.5 py-0.5 rounded text-sm font-[Space_Grotesk]">NavEntry</code>.
          Usa <code className="bg-[#EFF7CF] text-[#073042] px-1.5 py-0.5 rounded text-sm font-[Space_Grotesk]">when</code> para despachar por tipo de clave.
        </p>
        <CodeBlock filename="EntryProvider.kt" language="kotlin">
          {entryProviderLambdaCode}
        </CodeBlock>
        <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-2">
          <span className="material-symbols-outlined text-blue-500 shrink-0 mt-0.5" style={{ fontSize: '18px' }}>
            info
          </span>
          <p className="text-blue-700 text-sm font-[Inter]">
            El campo <code className="font-[Space_Grotesk] text-xs bg-blue-100 px-1 rounded">metadata</code> es opcional y permite pasar datos arbitrarios a un NavEntry sin acoplarlo al contenido.
          </p>
        </div>
      </section>

      {/* 4. Entry Provider DSL */}
      <section className="mb-10">
        <h2 id="entry-provider-dsl" className="text-xl font-semibold text-[#073042] font-[Inter] mb-3">
          4. Entry Provider — DSL
        </h2>
        <p className="text-gray-600 mb-4 leading-relaxed">
          La forma DSL usa la función <code className="bg-[#EFF7CF] text-[#073042] px-1.5 py-0.5 rounded text-sm font-[Space_Grotesk]">entryProvider {"{ ... }"}</code> con builders
          tipados. Es más concisa cuando tienes muchos destinos.
        </p>
        <CodeBlock filename="EntryProviderDSL.kt" language="kotlin">
          {entryProviderDslCode}
        </CodeBlock>
      </section>

      {/* 5. NavDisplay */}
      <section className="mb-10">
        <h2 id="nav-display" className="text-xl font-semibold text-[#073042] font-[Inter] mb-3">
          5. NavDisplay completo
        </h2>
        <p className="text-gray-600 mb-4 leading-relaxed">
          <code className="bg-[#EFF7CF] text-[#073042] px-1.5 py-0.5 rounded text-sm font-[Space_Grotesk]">NavDisplay</code> conecta el back stack con el entryProvider
          y maneja la navegación hacia atrás.
        </p>
        <CodeBlock filename="NavExample.kt" language="kotlin">
          {navDisplayCode}
        </CodeBlock>
      </section>

      {/* 6. Data flow */}
      <section className="mb-10">
        <h2 id="data-flow" className="text-xl font-semibold text-[#073042] font-[Inter] mb-4">
          6. Resumen del flujo de datos
        </h2>
        <div className="space-y-3">
          {[
            {
              step: '01',
              title: 'Eventos de navegación',
              desc: 'Las claves se agregan o quitan del backStack como respuesta a acciones del usuario.',
              icon: 'touch_app',
            },
            {
              step: '02',
              title: 'NavDisplay observa',
              desc: 'NavDisplay reacciona automáticamente a cualquier cambio en el backStack.',
              icon: 'visibility',
            },
            {
              step: '03',
              title: 'Resolución de entradas',
              desc: 'Para cada clave visible, NavDisplay llama al entryProvider que devuelve un NavEntry.',
              icon: 'sync_alt',
            },
            {
              step: '04',
              title: 'Renderizado',
              desc: 'NavDisplay muestra el contenido del NavEntry en pantalla usando las Scenes configuradas.',
              icon: 'phone_android',
            },
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-200">
              <div className="w-9 h-9 rounded-full bg-[#073042] text-[#EFF7CF] flex items-center justify-center text-xs font-bold font-[Inter] shrink-0">
                {step.step}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-[#073042]" style={{ fontSize: '18px' }}>
                    {step.icon}
                  </span>
                  <p className="font-semibold text-[#073042] text-sm font-[Inter]">{step.title}</p>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
              {i < 3 && (
                <div className="hidden sm:flex flex-col items-center absolute">
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </Layout>
  )
}
