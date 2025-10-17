import statistics
def price():
    list1 = []
    

    while True:
        item = input ('do you have an item price to insert? (yes/no): ').lower().strip()
        if item == 'yes':
            item_price = float(input('insert item price: '))
            list1.append(item_price)
            
        elif item == 'no':
            break
        else:
            print('invalid input')
        
    total = sum(list1)
    print(f'total price is = {total}')
    item_length = len(list1)
    return total, item_length, list1
    
def calculate_average(total, item_length):
    if item_length == 0:
        return 0
    average = total / item_length
    return average
def min_max(list1):
    max_price = max(list1)
    min_price = min(list1)
    return max_price, min_price
def standard_deviation(list1, average, item_length):
    standard_dev = (sum((x - average) ** 2 for x in list1) / item_length) ** 0.5
    return standard_dev

total, item_length, list1 = price()
average = calculate_average(total, item_length)
max_price, min_price = min_max(list1)
standard_dev = standard_deviation(list1, average, item_length)
print(f'list of item prices is: {list1}')
print (f'max price and min price are: {max_price} and {min_price}')
print(f'standard deviation is {standard_dev}')
print(f'average price is {average}')    
