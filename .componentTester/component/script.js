var connectedSystem;
const ClientApiFriendlyName = "DemoClientApi";
var parameters;

Appian.Component.onNewValue(function(allParameters) {
  connectedSystem = allParameters["connectedSystem"];
  parameters = allParameters;

  const grid = document.getElementById("paramGrid");
  grid.innerHTML = "";

  // Add headers
  ["Parameter", "Value", "Type"].forEach(text => {
  const cell = document.createElement("div");
  cell.className = "cell header";
  cell.textContent = text;
  grid.appendChild(cell);
  });

  // Add rows
  Object.entries(parameters).forEach(([key, value]) => {
  const keyCell = document.createElement("div");
  keyCell.className = "cell";
  keyCell.textContent = key;

  const valueCell = document.createElement("div");
  valueCell.className = "cell";
  valueCell.textContent = JSON.stringify(value);

  const typeCell = document.createElement("div");
  typeCell.className = "cell";
  typeCell.textContent = typeof(value);

  grid.appendChild(keyCell);
  grid.appendChild(valueCell);
  grid.appendChild(typeCell);
  });
});

async function callApi(){
  if(!connectedSystem){
    console.log("Please provide connected system before making client api call");
  }
  const payload = parameters;
  const securedPayload = [
       "boolean_inputOnly_hidden",
       "boolean_inputOnly_visible",

       "decimal_inputOnly_hidden",
       "decimal_inputOnly_visible",

       "integer_inputOnly_hidden",
       "integer_inputOnly_visible",

       "text_inputOnly_hidden",
       "text_inputOnly_visible",

       "dictionary_inputOnly_hidden",
       "dictionary_inputOnly_visible",

       "variant_inputOnly_hidden",
       "variant_inputOnly_visible",

       "booleanList_inputOnly_hidden",
       "booleanList_inputOnly_visible",

       "decimalList_inputOnly_hidden",
       "decimalList_inputOnly_visible",

       "integerList_inputOnly_hidden",
       "integerList_inputOnly_visible",

       "textList_inputOnly_hidden",
       "textList_inputOnly_visible",

       "dictionaryList_inputOnly_hidden",
       "dictionaryList_inputOnly_visible",

       "variantList_inputOnly_hidden",
       "variantList_inputOnly_visible",

       "typedValue_inputOnly_hidden",
       "typedValueList_inputOnly_hidden"
  ]

  try{
  const res = await Appian.Component.invokeClientApi(connectedSystem, ClientApiFriendlyName, payload, securedPayload);
  return res;
  }catch(error){
    console.log(error)
  };
}
