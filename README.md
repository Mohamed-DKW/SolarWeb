# Calculadora de ofertas fotovoltaicas
Es una aplicacón web para calcular y mostrar una propuesta de una instalación fotovoltaica.
El objetivo es ayudar a estimar el dimensionamiento de una instalación solar, su producción energética, el ahorro económico y el periodo de retorno de la instalación.  

## Funcionalidades principales
- Introducir datos de la vivienda.
- Selección de la provincia
- Calculo del número de paneles y potencia instalada (kWp).
- Estimación de producción solar mensual y anual (kWh).
- Cálculo del consumo mensual (kWh).
- Cálculo de la energía autoconsumida y excedente (kWh).
- Cálculo del porcentaje del consumo cubierto.
- Estimación del precio de la instalación.
- Estimación del ahorro anual.
- Cálculo de retorno de inversión (años).

## Tecnologías
El stack tecnológico que se utilizará para el frontend es React y Vite. React simplifica y permite dividir la interfaz en componentes reutilizables, por otro lado, Vite agiliza la configuración y el desarrollo. 
En el backend utilizaremos Node.js, Express y Typescript. Estas tecnologías son con las que más familiarizado estoy, express facilita la creación de una API Rest sencilla y Typescript nos ayudará a corregir errores de tipado durante la compilación del código.

## Arquitectura
El proyecto se estructurara con un híbrido entre la arquitectura MVC y una arquitectura de capas. Se incluira la lógica clásica de desarrollo con modelo-vista-controlador y se añadirá un servicio para separar las responsabilidades y la lógica de negocio de los controladores.
El frontend y el backend se comunicarán mediante una API REST utilizando HTTP y Json. El frontend enviará los datos al backend mediante una petición de POST. El backend validará los datos, ejecutará los cálculos correspondientes y devolverá los resultados en Json.

**Model:** define las estructuras y los tipos de datos.

**View:** corresponde a la interfaz de usuario desarrollada con React.

**Controller:** gestiona las peticiones HTTP y coordina las operaciones.

**Service:** contiene la lógica de negocio y los cálculos fotovoltaicos.

En el frontend se utilizará una capa de servicios para centralizar la comunicación con la API del backend.

## Estructura del proyecto

```
SolarWeb/
  Frontend/
    src/
      components/
      pages/
      services/
      hooks/
      types/
    public/
  Backend/
    src/
      models/
      controllers/
      routes/
      services/
      data/
  README.md
  CLAUDE.md
  IA.md
```

**Frontend**
Se encargará de desarrollar la interfaz e interacción con el usuario.


**Backend**
Se encarga de la API REST, la validación de datos y la ejecución de los cálculos fotovoltaicos.

**API REST**
GET /api/provincias: devuelve las provincias disponibles.

POST /api/calcular: recibe los datos de la vivienda y devuelve el cálculo de la oferta.

Esta organización permite separar las responsabilidades de cada parte de la aplicación, facilitando el mantenimiento, la reutilización y las pruebas del código.


## Decisiones
### Decisiones técnicas
En respuesta a las diferentes decisiones tomadas, primero hemos decidido redondear al alza los paneles necesarios, esto se realiza para poder dejar con servicio al cliente y que no falten paneles ya que no se pueden fraccionar. Si redondearamos hacia abajo corremos el riesgo de no cubrir la potencia necesaria para el consumo estimado.
He decidido limitar el número de paneles instalados a los que caben en la superficie, dividiendo la parte entera. Si no cabe ningún panel, o no hay suficiente superficie, se muestra mensaje de error. Si caben mnenos de los posibles, se instala el máximo número disponible. 
He establecido limites provisionales para prevenir numeros negativos, ceros o poco razonables y que produzcan resultados incoherentes. Se ha generado en base a un consumo más elevado del consumo habitual en España.
He decidido realizar el proyecto en inglés ya que la empresa trabaja con diferentes equipos internacionales y poner un lenguaje estandarizado evita confusiones al traducir, y facilita la colaboración entre equipos.
Al mostrar datos en la pantalla de resultados, se decidió destacar primero el ahorro anual estimado, seguido del precio de instalación y del periodo de retorno de la inversión. Estos son los datos más interesantes a nivel comercial por demostrar el valor y beneficio económico de la oferta.

Durante la revisión de los datos JSON se detectaron algunas inconsistencias: el perfil de consumo mensual suma un 103 % en lugar de un 100 %, faltaba un dato de radiación solar de A Coruña, el valor de Valencia parecía incorrecto y existía una discrepancia en el precio de instalación (1.2 frente a 1.200 €/kWp).
Al final decidimos no modificar los datos del consumo mensual a pesar de la incosistencia para mantener los datos proporcionados en el enunciado. 
En A Coruña decidí mostrar un error para evitar mostrar ofertas incorrectas con datos incompletos.
En Valencia había un dato mostrado con 70, se decidió modificarlo a 7.0 por ser inconsistente y parecer un error de escriptura.
En el precio de la instalación ocurrió algo similar ponia 1.2 en ve de 1.200 €/kWp como está indixcado en la tabla de precios de los parámetros fijos. 
Por último, se decidió mantener los cálculos internos con valores decimales y redondear únicamente para mostrar los resultados. Por este motivo, la suma de los valores mensuales visibles puede diferir ligeramente del total anual.
### Propuestas a mejorar
Una de las funcionalidades que considero interesante a implementar seria una base de datos donde el cliente pueda guardar los cálculos realizados, revisar ofertas anteriores, e incluso llegar a comparar diferentes ofertas.
Generar documentos PDF para que el comercial pueda mostrar al cliente y así facilitar la presentación de una forma más profesional.
Otra propuesta a mejorar seria la opción de poder tener diferentes precios de electricidad segun el horario, de esta forma podemos calcular diferentes periodos de consumo.
## Instalación y configuración
Requiere Node.js 22.12 o superior. Ejecutar cada parte en una terminal distinta.

```bash
cd Backend && npm install && npm run dev    # http://localhost:3000
cd Frontend && npm install && npm run dev   # http://localhost:5173
```
