class Node:
    """A single node in the linked list"""
    def __init__(self, data):
        self.data = data
        self.next = None  # Points to the next node

class LinkedList:
    """Simple linked list implementation"""
    def __init__(self):
        self.head = None  # First node in the list
    
    def append(self, data):
        """Add a new node at the end"""
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            return
        current = self.head
        while current.next:
            current = current.next
        current.next = new_node
    
    def prepend(self, data):
        """Add a new node at the beginning"""
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node
    
    def delete(self, data):
        """Remove first occurrence of data"""
        if not self.head:
            return
        
        if self.head.data == data:
            self.head = self.head.next
            return
        
        current = self.head
        while current.next:
            if current.next.data == data:
                current.next = current.next.next
                return
            current = current.next
    
    def find(self, data):
        """Search for data in the list"""
        current = self.head
        while current:
            if current.data == data:
                return True
            current = current.next
        return False
    
    def display(self):
        """Print all elements in the list"""
        elements = []
        current = self.head
        while current:
            elements.append(str(current.data))
            current = current.next
        return " -> ".join(elements) + " -> None"
    
    def size(self):
        """Return the number of elements"""
        count = 0
        current = self.head
        while current:
            count += 1
            current = current.next
        return count

# Example usage
if __name__ == "__main__":
    ll = LinkedList()
    ll.append(1)
    ll.append(2)
    ll.append(3)
    ll.prepend(0)
    
    print(f"List: {ll.display()}")
    print(f"Size: {ll.size()}")
    print(f"Find 2: {ll.find(2)}")
    
    ll.delete(2)
    print(f"After deleting 2: {ll.display()}")
    

# Linked List using Node Class.
head = Node(1)
head.next = Node(2)
head.next.next = Node(3)

print(head)
print(head.data)
print(head.next.data)
print(head.next.next.data)