import {test as baseTest} from '@playwright/test';

interface testDataForOrder {

    productName: string;
};
export const customTest = baseTest.extend<{testDataForOrder:testDataForOrder}>(
{
testDataForOrder :    {
 
    productName:"Hollywood Monsoon Night"
    
    }
    
    
    

}

)


