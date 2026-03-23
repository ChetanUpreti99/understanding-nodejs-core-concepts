#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(int argc, char* argv[]){
    // Open a file for writing
    FILE *outputFile = fopen(argv[1], "w");

    for (int i = 0; i < argc; i++){
        // Write to our destination stream
        fprintf(outputFile, " %s ", argv[i]); 
    }
    exit(0);
}