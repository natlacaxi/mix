#include <filesystem>
#include <iostream>
int main(){std::cout<<"[";bool f=1;for(auto&e:std::filesystem::directory_iterator("music")){if(!f)std::cout<<",";f=0;std::cout<<(char)34<<e.path().filename().string()<<(char)34;}std::cout<<"]
";}
