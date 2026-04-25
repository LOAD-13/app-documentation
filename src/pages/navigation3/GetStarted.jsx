import { useState } from 'react'
import Layout from '../../components/Layout'
import Badge from '../../components/Badge'
import CodeBlock from '../../components/CodeBlock'

const tocItems = [
  { id: 'overview', label: 'Descripción general', level: 1 },
  { id: 'artifacts', label: 'Artefactos', level: 1 },
  { id: 'version-old', label: 'Versión OLD (funciona)', level: 1 },
  { id: 'version-new', label: 'Versión NEW (oficial)', level: 1 },
  { id: 'differences', label: 'Diferencias clave', level: 1 },
]

const artifacts = [
  {
    name: 'Biblioteca de tiempo de ejecución de Navigation 3',
    desc: 'API de Core Navigation 3. Incluye NavEntry, EntryProvider y el DSL asociado.',
    artifact: 'androidx.navigation3:navigation3-runtime',
  },
  {
    name: 'Biblioteca de IU de Navigation 3',
    desc: 'Proporciona clases para mostrar contenido, incluidas NavDisplay y Scene.',
    artifact: 'androidx.navigation3:navigation3-ui',
  },
  {
    name: 'Ciclo de vida de ViewModel para Navigation 3',
    desc: 'Permite que los objetos ViewModel se delimiten a las entradas de la pila de actividades.',
    artifact: 'androidx.lifecycle:lifecycle-viewmodel-navigation3',
  },
  {
    name: 'Diseños adaptativos de Material 3 para Navigation 3',
    desc: 'Proporciona diseños adaptables para usar con NavDisplay.',
    artifact: 'androidx.compose.material3.adaptive:adaptive-navigation3',
  },
  {
    name: 'KotlinX Serialization',
    desc: 'Permite serializar las claves de navegación.',
    artifact: 'Plugin: org.jetbrains.kotlin.plugin.serialization\nLib: org.jetbrains.kotlinx:kotlinx-serialization-core',
  },
]

const oldVersionsToml = `[versions]
compileSdk = "36"
nav3Core = "1.0.1"
lifecycleViewmodelNav3 = "2.11.0-alpha03"
kotlinSerialization = "2.2.21"
kotlinxSerializationCore = "1.9.0"
material3AdaptiveNav3 = "1.3.0-alpha09"

[libraries]
androidx-navigation3-runtime = { module = "androidx.navigation3:navigation3-runtime", version.ref = "nav3Core" }
androidx-navigation3-ui = { module = "androidx.navigation3:navigation3-ui", version.ref = "nav3Core" }
androidx-lifecycle-viewmodel-navigation3 = { module = "androidx.lifecycle:lifecycle-viewmodel-navigation3", version.ref = "lifecycleViewmodelNav3" }
kotlinx-serialization-core = { module = "org.jetbrains.kotlinx:kotlinx-serialization-core", version.ref = "kotlinxSerializationCore" }
androidx-material3-adaptive-navigation3 = { group = "androidx.compose.material3.adaptive", name = "adaptive-navigation3", version.ref = "material3AdaptiveNav3" }

[plugins]
jetbrains-kotlin-serialization = { id = "org.jetbrains.kotlin.plugin.serialization", version.ref = "kotlinSerialization" }`

const oldBuildGradle = `plugins {
    alias(libs.plugins.jetbrains.kotlin.serialization)
}
dependencies {
    implementation(libs.androidx.navigation3.ui)
    implementation(libs.androidx.navigation3.runtime)
    implementation(libs.androidx.lifecycle.viewmodel.navigation3)
    implementation(libs.androidx.material3.adaptive.navigation3)
    implementation(libs.kotlinx.serialization.core)
}`

const newVersionsToml = `[versions]
nav3Core = "1.1.1"
lifecycleViewmodelNav3 = "2.11.0-beta01"
kotlinSerialization = "2.2.21"
kotlinxSerializationCore = "1.9.0"
material3AdaptiveNav3 = "1.3.0-alpha10"

[libraries]
androidx-navigation3-runtime = { module = "androidx.navigation3:navigation3-runtime", version.ref = "nav3Core" }
androidx-navigation3-ui = { module = "androidx.navigation3:navigation3-ui", version.ref = "nav3Core" }
androidx-lifecycle-viewmodel-navigation3 = { module = "androidx.lifecycle:lifecycle-viewmodel-navigation3", version.ref = "lifecycleViewmodelNav3" }
kotlinx-serialization-core = { module = "org.jetbrains.kotlinx:kotlinx-serialization-core", version.ref = "kotlinxSerializationCore" }
androidx-material3-adaptive-navigation3 = { group = "androidx.compose.material3.adaptive", name = "adaptive-navigation3", version.ref = "material3AdaptiveNav3" }

[plugins]
jetbrains-kotlin-serialization = { id = "org.jetbrains.kotlin.plugin.serialization", version.ref = "kotlinSerialization"}`

const newBuildGradle = `plugins {
    alias(libs.plugins.jetbrains.kotlin.serialization)
}
dependencies {
    implementation(libs.androidx.navigation3.ui)
    implementation(libs.androidx.navigation3.runtime)
    implementation(libs.androidx.lifecycle.viewmodel.navigation3)
    implementation(libs.androidx.material3.adaptive.navigation3)
    implementation(libs.kotlinx.serialization.core)
}`

export default function GetStarted() {
  const [activeTab, setActiveTab] = useState('old')

  return (
    <Layout tocItems={tocItems}>
      {/* Page header */}
      <div className="mb-8 pb-6 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="version">Navigation 3</Badge>
          <Badge variant="stable">API 34+</Badge>
        </div>
        <h1 id="overview" className="text-3xl font-bold text-[#073042] font-[Inter] mb-3">
          Comenzar
        </h1>
        <p className="text-gray-600 text-base leading-relaxed">
          Configura Navigation 3 en tu proyecto Android con Jetpack Compose.
          Esta página preserva las dependencias de ambas versiones — la OLD (que funciona) y la NEW (documentación oficial actual).
        </p>
      </div>

      {/* Artifacts table */}
      <section className="mb-10">
        <h2 id="artifacts" className="text-xl font-semibold text-[#073042] font-[Inter] mb-4">
          Artefactos disponibles
        </h2>
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#073042] text-[#EFF7CF]">
                <th className="text-left px-4 py-3 font-semibold font-[Inter]">Nombre</th>
                <th className="text-left px-4 py-3 font-semibold font-[Inter]">Qué hace</th>
                <th className="text-left px-4 py-3 font-semibold font-[Inter]">Artefacto</th>
              </tr>
            </thead>
            <tbody>
              {artifacts.map((row, i) => (
                <tr
                  key={i}
                  className={`border-t border-gray-200 hover:bg-[#EFF7CF]/30 transition-colors ${
                    i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                  }`}
                >
                  <td className="px-4 py-3 font-medium text-[#073042]">{row.name}</td>
                  <td className="px-4 py-3 text-gray-600">{row.desc}</td>
                  <td className="px-4 py-3">
                    {row.artifact.split('\n').map((line, j) => (
                      <code
                        key={j}
                        className="block text-xs bg-[#EFF7CF] text-[#073042] px-2 py-0.5 rounded font-[Space_Grotesk] mb-0.5 last:mb-0"
                      >
                        {line}
                      </code>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Version tabs */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-[#073042] font-[Inter] mb-4">
          Configuración de dependencias
        </h2>

        {/* Tab switcher */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('old')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium font-[Inter] transition-all ${
              activeTab === 'old'
                ? 'bg-[#073042] text-[#EFF7CF] shadow-md'
                : 'bg-white text-gray-500 border border-gray-200 hover:border-[#073042]/30 hover:text-[#073042]'
            }`}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
              verified
            </span>
            OLD — v1.0.1
            {activeTab === 'old' && (
              <span className="bg-[#EFF7CF] text-[#073042] text-xs px-1.5 py-0.5 rounded-full font-semibold ml-1">
                ✓ Funciona
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('new')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium font-[Inter] transition-all ${
              activeTab === 'new'
                ? 'bg-gray-700 text-white shadow-md'
                : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-400 hover:text-gray-700'
            }`}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
              description
            </span>
            NEW — v1.1.1
            {activeTab === 'new' && (
              <span className="bg-gray-200 text-gray-700 text-xs px-1.5 py-0.5 rounded-full font-semibold ml-1">
                Oficial
              </span>
            )}
          </button>
        </div>

        {/* OLD version panel */}
        {activeTab === 'old' && (
          <div id="version-old">
            {/* Banner */}
            <div className="flex items-start gap-3 bg-[#EFF7CF] border border-[#073042]/20 rounded-lg p-4 mb-6">
              <span className="material-symbols-outlined text-[#073042] mt-0.5 shrink-0" style={{ fontSize: '20px' }}>
                check_circle
              </span>
              <div>
                <p className="text-[#073042] font-semibold font-[Inter] text-sm mb-1">
                  Esta es la versión que funciona
                </p>
                <p className="text-[#073042]/70 text-sm font-[Inter]">
                  nav3Core <strong>1.0.1</strong> · lifecycleViewmodelNav3 <strong>2.11.0-alpha03</strong> · material3AdaptiveNav3 <strong>1.3.0-alpha09</strong>
                </p>
              </div>
            </div>

            <CodeBlock filename="libs.versions.toml" language="toml">
              {oldVersionsToml}
            </CodeBlock>
            <CodeBlock filename="app/build.gradle.kts" language="kotlin">
              {oldBuildGradle}
            </CodeBlock>
          </div>
        )}

        {/* NEW version panel */}
        {activeTab === 'new' && (
          <div id="version-new">
            {/* Banner */}
            <div className="flex items-start gap-3 bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
              <span className="material-symbols-outlined text-gray-500 mt-0.5 shrink-0" style={{ fontSize: '20px' }}>
                description
              </span>
              <div>
                <p className="text-gray-700 font-semibold font-[Inter] text-sm mb-1">
                  Documentación oficial actual
                </p>
                <p className="text-gray-500 text-sm font-[Inter]">
                  nav3Core <strong>1.1.1</strong> · lifecycleViewmodelNav3 <strong>2.11.0-beta01</strong> · material3AdaptiveNav3 <strong>1.3.0-alpha10</strong>
                </p>
              </div>
            </div>

            <CodeBlock filename="libs.versions.toml" language="toml">
              {newVersionsToml}
            </CodeBlock>
            <CodeBlock filename="app/build.gradle.kts" language="kotlin">
              {newBuildGradle}
            </CodeBlock>
          </div>
        )}
      </section>

      {/* Differences table */}
      <section>
        <h2 id="differences" className="text-xl font-semibold text-[#073042] font-[Inter] mb-4">
          Diferencias clave entre versiones
        </h2>
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-[#073042] font-[Inter]">Dependencia</th>
                <th className="text-left px-4 py-3 font-semibold font-[Inter]">
                  <span className="flex items-center gap-1.5 text-[#073042]">
                    <span className="w-2 h-2 rounded-full bg-[#073042] inline-block"></span>
                    OLD (funciona)
                  </span>
                </th>
                <th className="text-left px-4 py-3 font-semibold font-[Inter]">
                  <span className="flex items-center gap-1.5 text-gray-600">
                    <span className="w-2 h-2 rounded-full bg-gray-400 inline-block"></span>
                    NEW (oficial actual)
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ['nav3Core', '1.0.1', '1.1.1'],
                ['lifecycleViewmodelNav3', '2.11.0-alpha03', '2.11.0-beta01'],
                ['material3AdaptiveNav3', '1.3.0-alpha09', '1.3.0-alpha10'],
                ['compileSdk', '36', '36'],
              ].map(([dep, old, newVal], i) => (
                <tr
                  key={i}
                  className={`border-t border-gray-200 hover:bg-gray-50 transition-colors`}
                >
                  <td className="px-4 py-3 font-medium text-[#073042] font-[Space_Grotesk] text-xs">{dep}</td>
                  <td className="px-4 py-3">
                    <span className="bg-[#EFF7CF] text-[#073042] text-xs px-2 py-0.5 rounded font-[Space_Grotesk]">
                      {old}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded font-[Space_Grotesk] ${old === newVal ? 'bg-gray-100 text-gray-500' : 'bg-gray-200 text-gray-700'}`}>
                      {newVal}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </Layout>
  )
}
