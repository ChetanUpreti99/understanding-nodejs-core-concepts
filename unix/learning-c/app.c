#include <stdio.h>
#include <stdlib.h>


int main(){
    printf("Hello, World! \n");

    int a = 64;
    int *myPointer =  &a;
    int myPointer2 =  *(myPointer);
    printf("%d\n", myPointer2);
    int *allocatedMemory = malloc(12);
    allocatedMemory[0] = 343;
    printf("%d\n", allocatedMemory[0]);
    return 0;

}