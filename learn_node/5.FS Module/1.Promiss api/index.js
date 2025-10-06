import * as fs from 'fs/promises'

//CREATING FILE

//**Example : 1
// try {
//     await fs.mkdir('/home/nd/Desktop/nodeDirectory') // <- It creates a folder named nodeDirectory in this path /home/nd/Desktop
//     console.log('Folder created');

// } catch (error) {
//     console.log(error);
// }

//_______________________________________________________________

//**Example : 2 -delete the nodeDirectory file that is created in the above example 
// try {
//     await fs.mkdir('/home/nd/Desktop/nodeDirectory/nodeFile') // <- It will give an error beacuse there no such directory nodeDirectory
//     console.log('Folder created');

// } catch (error) {
//     console.log(error);
// }

//_______________________________________________________________

//**Example : 3 - if {recursive:true} mentioned then even the directory is not created , the directories will be created automatically
// try {
//     await fs.mkdir('/home/nd/Desktop/nodeDirectory/nodeFile/extraFile',{recursive:true})//<- when i run this i have only till desktop. After that, all the directories are created automatically
//     console.log('Folder created');
// } catch (error) {
//     console.log(error);
// }

//______________________________________            XXXXXXXXX           ________________________________________

//READ THE CONTENT
//Now just keep the directory till nodeDirectory . Now, inside nodeDirectory create a text file and have some content on it
//**Example 1
// try {
//     const files = await fs.readdir('/home/nd/Desktop/nodeDirectory') // <- it will print the files name that are present in the nodeDirectory folder
//     console.log(files);
//     for (const file of files) {
//         console.log(file);
//     }
// } catch (error) {
//     console.log(error);
// }

//______________________________________            XXXXXXXXX           ________________________________________

//REMOVE FOLDER/DIRECTORY
//If you want to remove a folder then it should not contain anything inside meaning that it should be empty
//**Example 1:
// try {
//     await fs.rmdir("/home/nd/Desktop/nodeDirectory/test") // <- here I need to delete test folder. After this will be executed the folder test will be deleted if there is nothing inside.what if it contains file named hello or folder named hello? the answer is : error from terminal : directory not empty.
// } catch (error) {
//     console.log(error);
// }

//______________________________________            XXXXXXXXX           ________________________________________

//CREATE AND WRITE FILES
//**Example 1: 
// try {
//     await fs.writeFile('README.md','Hello,How are doing? Kavisindhu') // <-craetes this file in the same directory I am in ths vs code
// } catch (error) {
//     console.log(error);
// }

//**Example : 2 -append data instead of replacing
// try {
//     await fs.appendFile('README.md','\nThis is append content into the README.md') //<-\n leads to appen it in the next line. if there is no \n then the appended contents will be printed next to the previous content not in the new line
// } catch (error) {
//     console.log(error);
// }

//****************************************************************************************
// **When you run this code in Node.js:

// >> await fs.writeFile('README.md', 'Hello, How are you doing? Kavisindhu');

// **How Node.js knows where to create the file:

// -'README.md' is a relative path.

// -Node resolves relative paths based on the current working directory (CWD) of the Node.js process — not your VS Code folder itself.

// -By default, when you run node file.js, the CWD is the folder where you executed the node command in the terminal.

// **If you want to control exactly where the file is created:
// Absolute path :
// >> await fs.writeFile('/home/nd/Desktop/test/README.md', 'content');

//_____________________________     XXXXXXXXX    _____________________________________    

//READ FILE
//**Example : 1
// try {
//     const data = await fs.readFile('README.md','utf-8')
//     // const data = await fs.readFile('README.md','utf-8') if you did not mention the flag utf-8, then the output will look like : <Buffer 48 65 6c 6c 6f 2c 48 6f 77 20 61 72 65 20 64 6f 69 6e 67 3f 20 4b 61 76 69 73 69 6e 64 68 75>
//     console.log(data);
// } catch (error) {
//     console.log(error);
// }

//_____________________________     XXXXXXXXX    _____________________________________    

//COPY FILE
// try {
//     await fs.copyFile('README.md','info.txt') // <- After you run the code a new file named info.txt wiil be created with the content of README.md
// } catch (error) {
//     console.log(error);
// }

//_____________________________     XXXXXXXXX    _____________________________________    

//GET FILE INFORMATION
try {
    const info = await fs.stat('info.txt')
    console.log(info) // <- gives all the data about this file
    console.log(info.isDirectory());
    console.log(info.isFile()); // <-true
     // <- gives false , beacause it is a file
} catch (error) {
    console.log(error);
}



//************************************************************************************ await can only be used inside an async function.But in your example, there’s a special case: Top - Level await.

// In recent Node.js versions(v14 + with modules, and fully stable in v16 +), you can use await directly in a module without wrapping it in an async function.

// This only works if your file is treated as a module(i.e., .mjs file or "type": "module" in package.json).

// file: createFolder.mjs or file.js with "type": "module" in package.json
// import * as fs from 'fs/promises';

// try {
//     await fs.mkdir('/home/nd/Desktop/nodeDirectory');
//     console.log('Folder created');
// } catch (error) {
//     console.log(error);
// }
// ✅ Works because Node.js allows top-level await in ES modules.

// Old way (without top-level await)
// import * as fs from 'fs/promises';

// async function createFolder() {
//     try {
//         await fs.mkdir('/home/nd/Desktop/nodeDirectory');
//         console.log('Folder created');
//     } catch (error) {
//         console.log(error);
//     }
// }

// createFolder();


// This works in any Node.js file, whether it’s CommonJS or ES module.

// So basically:

// Top-level await: Only in ES modules.

// Regular await: Must be inside an async function.