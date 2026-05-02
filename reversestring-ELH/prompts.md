Desarrollo con ChatGPT
-----------------------
Para generar el código que he comiteado he usado ChatGPT con un usuario gratuito. 

Los prompts que he usado han sido:

**Prompt inicial**
```
Hi, I want you to act as a competent javascript programmer. I need a javascript application that given a string reverse the order of its characters.

The code must be in the folder /home/edu/ws/AI4Devs/AI4Devs-intro-2604/reversestring-ELH. 
The directory reversestring-ELH has to be created as a copy of the folder /home/edu/ws/AI4Devs/AI4Devs-intro-2604/template directory. After that, reversestring-ELH will be your working directory.

The application must present a local web-page that has:
- A title "Reverse String"
- A text-box where the user can write or paste a text.
- A button for executing the reverse of the chars. The result must be shown in the same text-box as the entry text and override it.
- A button for copying the text in the text-box to the clipboard.

The code must be written in plain Javascript and html (DO NOT USE React/Next.js or any other fancy technology). You must use for that the files index.html and script.js in reversestring-ELH.

Before doing anything, present me with a plan. If you need any clarification, ask me. If you have any suggestion, propose it to me.
```

**Respuesta a sus sugerencias y petición de aclaraciones**
```
About clarifications:
1. Yes. Minimal styling.
2. Yes. Include a small confirmation message.

About the suggestions, are good but for now the basic implementation is enough.
```

**Petición de que me implemente los cambios**
```
Perfect! Please proceed with the implementation of the plan.
```
Sobre esto, me ha vuelto a presentar el plan con todos los pasos que he tenido que realizar de forma manual. Entiendo que el chat no tiene permiso para ejecutar nada en mi ordenador.

Intento con Fragments
---------------------
Antes de usar ChatGPT probé con Fragments con el modelo Claude Sonet 4 que estaba por defecto. El prom inical fue básicamente el mismo salvo la advertencia "DO NOT USE React/Next.js or any other fancy technology". Sonet se empeño en un primer momento en hacer el código con React/Next.js pese a que ya le había dicho que quería JavaScript y HTML, y cuando le corregí se embucló y no me llego a terminar de mostrar el plan. No se si el problema ha estado en mi prom (lo dudo pero tal vez no fuese suficentemente claro, al menos para Sonet), en el modelo seleccionado (Claude Sonet 4) o la aplicación de chat (Fragments) que tal vez no he sabido utilizar correctamente. 
